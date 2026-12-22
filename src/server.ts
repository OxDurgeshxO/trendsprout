// Worker entry point: the TanStack Start handler, security headers, and the
// daily counter class.
import handler from "@tanstack/react-start/server-entry";

export { DailyLimit } from "./lib/daily-limit";

const SECURITY_HEADERS = {
  // TanStack Start puts its page data in inline scripts.
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
};

export default {
  async fetch(...args: Parameters<typeof handler.fetch>): Promise<Response> {
    const page = await handler.fetch(...args);
    const response = new Response(page.body, page);
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      response.headers.set(name, value);
    }
    return response;
  },
};
