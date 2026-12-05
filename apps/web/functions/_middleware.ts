import { negotiate, varyOnAccept } from "../edge/negotiate";
import type { Assets } from "../edge/negotiate";

interface Context {
  readonly request: Request;
  readonly env: { readonly ASSETS: Assets };
  readonly next: () => Promise<Response>;
}

export async function onRequest(context: Context): Promise<Response> {
  const markdown = await negotiate(context.request, context.env.ASSETS);

  return markdown ?? varyOnAccept(context.request, await context.next());
}
