import { type Assets, negotiate, varyOnAccept } from "./negotiate";

interface Env {
  readonly ASSETS: Assets;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const markdown = await negotiate(request, env.ASSETS);

    return markdown ?? varyOnAccept(request, await env.ASSETS.fetch(request));
  },
};
