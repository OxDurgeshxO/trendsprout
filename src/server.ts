// Worker entry point: the TanStack Start handler plus the daily counter class.
import handler from "@tanstack/react-start/server-entry";

export { DailyLimit } from "./lib/daily-limit";

export default { fetch: handler.fetch };
