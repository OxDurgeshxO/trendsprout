import { createServerFn } from "@tanstack/react-start";
import { generateSets, validateRequest } from "./generate";

/** Called by the dashboard. Runs on the server, so the AI key stays there. */
export const generateContent = createServerFn({ method: "POST" })
  .validator(validateRequest)
  .handler(({ data }) => generateSets(data));
