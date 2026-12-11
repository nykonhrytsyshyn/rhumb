import { readFile } from "node:fs/promises";
import path from "node:path";

import type { Connect, Plugin, PreviewServer } from "vite";

import { markdownPathFor, wantsMarkdown } from "../edge/negotiate.ts";

export function markdownNegotiation(): Plugin {
  let outDir = "";

  return {
    name: "rhumb:markdown-negotiation",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    configurePreviewServer(server: PreviewServer) {
      const middleware: Connect.NextHandleFunction = (
        request,
        response,
        next,
      ) => {
        const target =
          request.method === "GET" || request.method === "HEAD"
            ? markdownPathFor(
                new URL(request.url ?? "/", "http://localhost").pathname,
              )
            : undefined;

        if (target === undefined) {
          next();

          return;
        }

        response.setHeader("Vary", "Accept");

        if (!wantsMarkdown(request.headers.accept ?? null)) {
          next();

          return;
        }

        readFile(path.join(outDir, target)).then(
          (body) => {
            response.setHeader("Content-Type", "text/markdown; charset=utf-8");
            response.setHeader("Content-Location", target);
            response.end(request.method === "HEAD" ? undefined : body);
          },
          () => {
            next();
          },
        );
      };

      server.middlewares.use(middleware);
    },
  };
}
