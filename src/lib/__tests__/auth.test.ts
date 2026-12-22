import { describe, expect, it } from "vitest";
import { signInWithEmail, signUpWithEmail } from "../auth";

describe("email auth without Supabase", () => {
  it("refuses instead of accepting any password", async () => {
    await expect(signInWithEmail("a@example.com", "anything")).rejects.toThrow("not set up");
    await expect(signUpWithEmail("a@example.com", "anything", "A")).rejects.toThrow("not set up");
  });
});
