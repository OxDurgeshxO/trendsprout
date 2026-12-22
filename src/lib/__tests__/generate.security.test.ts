import { describe, it, expect, vi, afterEach } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const REPO_ROOT = resolve(import.meta.dirname, "../../..");

function collectFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      if (entry !== "__tests__" && entry !== "node_modules" && entry !== "dist") {
        results.push(...collectFiles(fullPath));
      }
    } else if (/\.(ts|tsx|js|jsx)$/.test(entry)) {
      results.push(fullPath);
    }
  }
  return results;
}

describe("TrendSprout Gemini API Key Security", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("never references VITE_GEMINI_API_KEY anywhere in src/", () => {
    const files = collectFiles(join(REPO_ROOT, "src"));
    for (const file of files) {
      const content = readFileSync(file, "utf8");
      expect(content, `Found VITE_GEMINI_API_KEY in ${file}`).not.toContain(
        "VITE_GEMINI_API_KEY",
      );
    }
  });

  it("never passes VITE_GEMINI_API_KEY in .github/workflows/deploy.yml", () => {
    const deployYml = readFileSync(
      join(REPO_ROOT, ".github/workflows/deploy.yml"),
      "utf8",
    );
    expect(deployYml).not.toContain("VITE_GEMINI_API_KEY");
  });

  it("keeps live generation server-side via createServerFn without import.meta.env", () => {
    const generateSource = readFileSync(
      join(REPO_ROOT, "src/lib/generate.ts"),
      "utf8",
    );
    const serverFnSource = readFileSync(
      join(REPO_ROOT, "src/lib/generate-content.ts"),
      "utf8",
    );
    expect(serverFnSource).toContain("createServerFn");
    expect(generateSource).not.toMatch(/import\.meta\.env/);
    expect(generateSource).toContain("process.env?.GEMINI_API_KEY");
  });

  it("ignores VITE_GEMINI_API_KEY at runtime when GEMINI_API_KEY is absent", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    vi.stubEnv("OPENAI_API_KEY", "");
    vi.stubEnv("VITE_GEMINI_API_KEY", "should-never-be-read-from-vite-env");

    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const { resolveServerLlmKeys } = await import("../generate");
    const keys = resolveServerLlmKeys();
    expect(keys.geminiKey).toBeUndefined();
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
