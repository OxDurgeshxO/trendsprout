// The parts of the Workers runtime module this app uses.
declare module "cloudflare:workers" {
  export const env: Record<string, unknown>;

  export interface DurableObjectState {
    storage: {
      get<T>(key: string): Promise<T | undefined>;
      put(entries: Record<string, unknown>): Promise<void>;
      setAlarm(time: number): Promise<void>;
      deleteAll(): Promise<void>;
    };
  }
  export class DurableObject {
    constructor(ctx: DurableObjectState, env: unknown);
    protected ctx: DurableObjectState;
  }
}
