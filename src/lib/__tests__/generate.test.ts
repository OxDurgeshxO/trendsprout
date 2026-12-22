import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const cf = vi.hoisted(() => ({
  setStatus: vi.fn(),
  env: {} as Record<string, unknown>,
  ip: "203.0.113.7",
}));
vi.mock("cloudflare:workers", () => ({
  env: cf.env,
  DurableObject: class {
    constructor(public ctx: unknown) {}
  },
}));
vi.mock("@tanstack/react-start/server", () => ({
  getRequestHeader: () => cf.ip,
  setResponseStatus: cf.setStatus,
}));

import { isContentSet } from "../content-set";
import { DailyLimit, PER_VISITOR, SITE_TOTAL } from "../daily-limit";
import { generateSets, validateRequest, visitorKey } from "../generate";

const ask = (niche: string) => generateSets(validateRequest({ niche }));
const geminiSays = (sets: unknown) =>
  new Response(
    JSON.stringify({
      candidates: [{ content: { parts: [{ text: JSON.stringify(sets) }] } }],
    }),
  );

let minuteOk: boolean;
let dayOk: boolean;
const take = vi.fn(async (_visitor: string) => dayOk);

beforeEach(() => {
  minuteOk = dayOk = true;
  cf.env.GENERATE_LIMIT = { limit: async () => ({ success: minuteOk }) };
  cf.env.DAILY_LIMIT = { idFromName: (n: string) => n, get: () => ({ take }) };
  vi.stubEnv("GEMINI_API_KEY", "test-key");
  vi.stubEnv("OPENAI_API_KEY", "");
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  take.mockClear();
});

describe("live answers", () => {
  it("returns a well-formed answer and renumbers the sets", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    const good = (await ask("Chess")).data;
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      geminiSays(good.map((s) => ({ ...s, content_set_id: 1 }))),
    );
    const res = await ask("Chess");
    expect(res.provider).toBe("live");
    expect(res.data.map((s) => s.content_set_id)).toEqual([1, 2]);
  });

  it("uses examples when the answer is missing fields", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      geminiSays([{ content_set_id: 1 }]),
    );
    const res = await ask("Chess");
    expect(res.provider).toBe("showcase-engine");
    expect(res.data.every(isContentSet)).toBe(true);
  });

  it("passes a time limit to the request and uses examples when it is hit", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockRejectedValue(new DOMException("slow", "TimeoutError"));
    expect((await ask("Chess")).provider).toBe("showcase-engine");
    expect(fetchSpy.mock.calls[0][1]?.signal).toBeInstanceOf(AbortSignal);
  });
});

describe("limits", () => {
  it("refuses when the per-minute limit is reached", async () => {
    minuteOk = false;
    await expect(ask("Chess")).rejects.toThrow("Too many requests");
    expect(cf.setStatus).toHaveBeenCalledWith(429);
  });

  it.each([
    ["the daily limit is reached", () => (dayOk = false)],
    ["the daily limit is not set up", () => delete cf.env.DAILY_LIMIT],
    ["the per-minute limit is not set up", () => delete cf.env.GENERATE_LIMIT],
  ])("never calls the AI when %s", async (_name, arrange) => {
    arrange();
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    expect((await ask("Chess")).provider).toBe("showcase-engine");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("does not use up the daily limit when no AI key is set", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    await ask("Chess");
    expect(take).not.toHaveBeenCalled();
  });

  it("counts one IPv6 network as one visitor", () => {
    expect(visitorKey("2001:db8:1:2::1")).toBe(visitorKey("2001:0db8:1:2:a:b:c:d"));
    expect(visitorKey("2001:db8::1")).toBe("2001:db8:0:0");
    expect(visitorKey("2001:db8:1:3::1")).not.toBe(visitorKey("2001:db8:1:2::1"));
    expect(visitorKey("203.0.113.7")).toBe("203.0.113.7");
  });
});

describe("daily counter", () => {
  const counter = () => {
    const store = new Map<string, unknown>();
    const storage = {
      get: async (k: string) => store.get(k),
      put: async (o: object) => Object.entries(o).forEach(([k, v]) => store.set(k, v)),
      setAlarm: vi.fn(),
      deleteAll: async () => store.clear(),
    };
    return { store, storage, limit: new DailyLimit({ storage } as never, {} as never) };
  };

  it("stops one visitor without stopping others", async () => {
    const { limit } = counter();
    for (let i = 0; i < PER_VISITOR; i++) expect(await limit.take("a")).toBe(true);
    expect(await limit.take("a")).toBe(false);
    expect(await limit.take("b")).toBe(true);
  });

  it("stops everyone at the site total, and deletes addresses afterwards", async () => {
    const { limit, store, storage } = counter();
    for (let i = 0; i < SITE_TOTAL; i++) expect(await limit.take(`v${i}`)).toBe(true);
    expect(await limit.take("new")).toBe(false);
    expect(storage.setAlarm).toHaveBeenCalledTimes(1);
    await limit.alarm();
    expect(store.size).toBe(0);
  });
});

describe("examples", () => {
  beforeEach(() => vi.stubEnv("GEMINI_API_KEY", ""));

  it.each(["Dog training", "Hair care", "Coding tutorials", "Outfit ideas", "Mental health", "constructor"])(
    "writes about %s, not a preset topic",
    async (niche) => {
      const { data } = await ask(niche);
      expect(data[0].video_concept.title.toLowerCase()).toContain(niche.toLowerCase());
    },
  );

  it.each(["Fashion", "Fitness", "Gaming", "Travel", "Food", "Tech"])(
    "gives two different sets for the %s preset",
    async (niche) => {
      const { data } = await ask(niche);
      expect(data.map((s) => s.content_set_id)).toEqual([1, 2]);
      expect(data[0].video_concept.title).not.toContain("Transformation Method");
    },
  );
});

describe("input", () => {
  it.each([["abc", 2], [-1, 2], [99, 2], [1, 1], [undefined, 2]])(
    "turns count %s into %s",
    (count, expected) => {
      expect(validateRequest({ niche: "Chess", count }).count).toBe(expected);
    },
  );

  it("rejects an empty or very long niche", () => {
    expect(() => validateRequest({ niche: " " })).toThrow("required");
    expect(() => validateRequest({ niche: "x".repeat(101) })).toThrow("too long");
  });
});
