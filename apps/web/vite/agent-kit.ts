import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

import { type Plugin, build, createServer } from "vite";

import type {
  AgentKitFile,
  AgentKitFileInfo,
  AgentKitInput,
} from "@rhumb/agent-kit";

import { readZip } from "./zip-reader.ts";

interface ServedFile {
  readonly fileName: string;
  readonly mime: string;
  readonly data: Uint8Array;
}

export interface KitModule {
  readonly buildAgentKit: (input: AgentKitInput) => readonly AgentKitFile[];
  readonly AGENT_KIT_FILES: readonly AgentKitFileInfo[];
}

const BASE_PATH = "/agents/";
const KIT_ROOT = path.resolve(
  import.meta.dirname,
  "..",
  "..",
  "..",
  "packages",
  "agent-kit",
);
const CONTENT_DIR = path.join(KIT_ROOT, "content");
const KIT_ENTRY = path.join(KIT_ROOT, "src", "api", "kit", "index.ts");
const VALIDATOR_ENTRY = path.join(KIT_ROOT, "scripts", "validate-cli.ts");

function walk(dir: string): readonly string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? walk(path.join(dir, entry.name))
      : [path.join(dir, entry.name)],
  );
}

/** The texts of the content folder, by path inside it. */
export function readSources(): Readonly<Record<string, string>> {
  return Object.fromEntries(
    walk(CONTENT_DIR).map((file) => [
      path.relative(CONTENT_DIR, file).split(path.sep).join("/"),
      readFileSync(file, "utf8").replace(/\r\n/g, "\n"),
    ]),
  );
}

/** Bundles the checker into one file an agent can run with plain Node. */
async function bundleValidator(): Promise<string> {
  const output = await build({
    configFile: false,
    logLevel: "silent",
    build: {
      write: false,
      ssr: VALIDATOR_ENTRY,
      target: "node22",
      minify: false,
      rolldownOptions: {
        output: { format: "es", entryFileNames: "validate.mjs" },
      },
    },
    ssr: { noExternal: true },
  });
  const outputs = Array.isArray(output) ? output : [output];
  const chunk = outputs
    .flatMap((result) => ("output" in result ? result.output : []))
    .find((item) => item.type === "chunk" && item.isEntry);

  if (chunk?.type !== "chunk") {
    throw new Error("The agent kit checker was not bundled");
  }

  return `#!/usr/bin/env node\n${chunk.code}`;
}

function packageVersion(root: string): string {
  const manifest = JSON.parse(
    readFileSync(path.join(root, "package.json"), "utf8"),
  ) as { readonly version: string };

  return manifest.version;
}

/**
 * The kit is TypeScript of a workspace package, which Node cannot load by
 * itself, so it is loaded through a short-lived Vite server that transforms it.
 */
export async function loadKit(root: string): Promise<KitModule> {
  const server = await createServer({
    configFile: false,
    root,
    logLevel: "silent",
    appType: "custom",
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });

  try {
    return (await server.ssrLoadModule(KIT_ENTRY)) as KitModule;
  } finally {
    await server.close();
  }
}

async function makeKit(root: string): Promise<readonly ServedFile[]> {
  const kit = await loadKit(root);
  const files = kit.buildAgentKit({
    version: packageVersion(root),
    sources: readSources(),
    validator: await bundleValidator(),
  });

  return [
    ...files,
    {
      fileName: "index.json",
      mime: "application/json; charset=utf-8",
      data: new TextEncoder().encode(
        makeIndex(kit, files, packageVersion(root)),
      ),
    },
  ];
}

/** A machine-readable list of the files, so a tool need not parse a page. */
function makeIndex(
  kit: KitModule,
  files: readonly AgentKitFile[],
  version: string,
): string {
  return `${JSON.stringify(
    {
      name: "rhumb-diagrams",
      version,
      homepage: "https://rhumb.nykon.me",
      files: files.map((file) => ({
        id: file.id,
        kind: kit.AGENT_KIT_FILES.find((info) => info.id === file.id)?.kind,
        path: `${BASE_PATH}${file.fileName}`,
        mime: file.mime,
        bytes: file.data.byteLength,
        sha256: createHash("sha256").update(file.data).digest("hex"),
      })),
    },
    null,
    2,
  )}\n`;
}

const DISCOVERY_DIR = ".well-known/agent-skills";
const DISCOVERY_SCHEMA =
  "https://schemas.agentskills.io/discovery/0.2.0/schema.json";

function skillDescription(skillMd: string): string {
  const match = /^description:\s*(".*")\s*$/m.exec(skillMd);

  return match?.[1] === undefined ? "" : String(JSON.parse(match[1]));
}

/**
 * The skill laid out for the Agent Skills Discovery index: its files under
 * `/.well-known/agent-skills/<name>/` and an `index.json` that lists it with
 * the digest of its `SKILL.md`, so an installer can find and update it.
 */
function skillDiscovery(
  zip: Uint8Array,
): ReadonlyMap<string, Uint8Array | string> {
  const entries = readZip(zip);
  const output = new Map<string, Uint8Array | string>();
  let skillMd: Uint8Array | undefined;
  let name = "";

  for (const [entry, data] of entries) {
    const [folder, ...rest] = entry.split("/");

    if (folder === undefined || rest.length === 0) {
      continue;
    }

    name = folder;
    output.set(`${DISCOVERY_DIR}/${folder}/${rest.join("/")}`, data);

    if (rest.join("/") === "SKILL.md") {
      skillMd = data;
    }
  }

  if (skillMd === undefined) {
    throw new Error("The skill archive has no SKILL.md");
  }

  output.set(
    `${DISCOVERY_DIR}/index.json`,
    `${JSON.stringify(
      {
        $schema: DISCOVERY_SCHEMA,
        skills: [
          {
            name,
            type: "skill-md",
            description: skillDescription(new TextDecoder().decode(skillMd)),
            url: `/${DISCOVERY_DIR}/${name}/SKILL.md`,
            digest: `sha256:${createHash("sha256").update(skillMd).digest("hex")}`,
          },
        ],
      },
      null,
      2,
    )}\n`,
  );

  return output;
}

/**
 * Serves the skills and prompts for AI agents under `/agents/`: emitted as
 * files by a build, built on demand (and again after an edit of the content)
 * by the dev server. They are made from `packages/agent-kit`, so there is
 * nothing to commit.
 */
export function agentKit(): Plugin {
  let root = process.cwd();
  let cached: Promise<readonly ServedFile[]> | undefined;

  return {
    name: "rhumb:agent-kit",

    configResolved(config) {
      root = config.root;
    },

    async buildStart() {
      if (this.environment.mode !== "build") {
        return;
      }

      const files = await makeKit(root);

      for (const file of files) {
        this.emitFile({
          type: "asset",
          fileName: `${BASE_PATH.slice(1)}${file.fileName}`,
          source: file.data,
        });
      }

      const skill = files.find((file) => file.fileName.endsWith(".zip"));

      if (skill !== undefined) {
        for (const [fileName, source] of skillDiscovery(skill.data)) {
          this.emitFile({ type: "asset", fileName, source });
        }
      }
    },

    configureServer(server) {
      server.watcher.add(CONTENT_DIR);
      server.watcher.on("all", (_event, changed) => {
        if (changed.startsWith(CONTENT_DIR)) {
          cached = undefined;
        }
      });

      server.middlewares.use((request, response, next) => {
        const url = request.url?.split("?")[0] ?? "";

        if (!url.startsWith(BASE_PATH)) {
          next();

          return;
        }

        cached ??= makeKit(root);
        cached
          .then((files) => {
            const file = files.find(
              (candidate) => `${BASE_PATH}${candidate.fileName}` === url,
            );

            if (file === undefined) {
              next();

              return;
            }

            response.setHeader("Content-Type", file.mime);
            response.setHeader("Cache-Control", "no-store");
            response.end(file.data);
          })
          .catch((error: unknown) => {
            cached = undefined;
            next(error);
          });
      });
    },
  };
}
