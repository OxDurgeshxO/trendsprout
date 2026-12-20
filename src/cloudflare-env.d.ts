// Workers runtime module; only `env` is used here.
declare module "cloudflare:workers" {
  export const env: Record<string, unknown>;
}
