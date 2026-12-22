import { DurableObject } from "cloudflare:workers";

// Live AI requests allowed per UTC day. Keep SITE_TOTAL below the daily request
// quota of the Gemini key, and PER_VISITOR well below SITE_TOTAL.
export const PER_VISITOR = 10;
export const SITE_TOTAL = 100;

/** Counts one day's live AI requests. The caller uses one instance per date. */
export class DailyLimit extends DurableObject {
  async take(visitor: string): Promise<boolean> {
    const { storage } = this.ctx;
    const key = `visitor:${visitor}`;
    const total = (await storage.get<number>("total")) ?? 0;
    const mine = (await storage.get<number>(key)) ?? 0;
    if (total >= SITE_TOTAL || mine >= PER_VISITOR) return false;

    await storage.put({ total: total + 1, [key]: mine + 1 });
    // The day is over 24 hours from now, so the addresses can go.
    if (total === 0) await storage.setAlarm(Date.now() + 24 * 60 * 60 * 1000);
    return true;
  }

  async alarm(): Promise<void> {
    await this.ctx.storage.deleteAll();
  }
}
