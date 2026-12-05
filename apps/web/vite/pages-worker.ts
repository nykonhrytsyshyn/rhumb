import { writeFile } from "node:fs/promises";
import path from "node:path";

import { type Plugin, build } from "vite";

const ENTRY = path.resolve(import.meta.dirname, "../edge/worker.ts");

async function bundleWorker(): Promise<string> {
  const output = await build({
    configFile: false,
    logLevel: "silent",
    build: {
      write: false,
      ssr: ENTRY,
      target: "es2022",
      minify: false,
      rolldownOptions: {
        output: { format: "es", entryFileNames: "_worker.js" },
      },
    },
    ssr: { noExternal: true },
  });
  const outputs = Array.isArray(output) ? output : [output];
  const chunk = outputs
    .flatMap((result) => ("output" in result ? result.output : []))
    .find((item) => item.type === "chunk" && item.isEntry);

  if (chunk?.type !== "chunk") {
    throw new Error("The Pages worker was not bundled");
  }

  return chunk.code;
}

export function pagesWorker(): Plugin {
  let outDir = "";

  return {
    name: "rhumb:pages-worker",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      await writeFile(path.join(outDir, "_worker.js"), await bundleWorker());
    },
  };
}
