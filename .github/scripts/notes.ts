/**
 * ## Release notes for Rhumb
 *
 * Builds the text of the release pull request and of the product GitHub Release
 * from the same three sources, so what is reviewed is what gets published:
 *
 *  - one table of versions (the product and every public package);
 *  - the changesets of the pending packages, as "What's new in the packages";
 *  - the commits since the previous release, grouped by Conventional Commits.
 *
 * ### Commands:
 *  - `pr|release --version <YY.M.N> --range <a..b> [--previous <vYY.M.N>]`:
 *      Print the Markdown body. `GITHUB_REPOSITORY` and `GITHUB_SERVER_URL`
 *      are used for links when set.
 *
 * Preview locally:
 *  `node .github/scripts/notes.ts pr --version 26.12.4 --range origin/release..origin/dev`
 *
 * See: RELEASING.md
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

import {
  changelogSection,
  pendingPackages,
  publicPackages,
  readPackages,
} from "./packages.ts";

export interface Commit {
  readonly hash: string;
  readonly subject: string;
  readonly body: string;
}

export interface VersionRow {
  readonly name: string;
  readonly previous: string | null;
  readonly next: string | null;
}

export interface PackageSection {
  readonly name: string;
  readonly section: string;
}

interface Entry {
  readonly scope: string | null;
  readonly text: string;
  readonly hash: string;
}

const SUBJECT_PATTERN = /^([a-z]+)(?:\(([^()]*)\))?(!)?:\s*(.+)$/i;
const SKIP_TAG_PATTERN = /\s*\[[a-z]+-skip\]/gi;
const MAX_ENTRIES = 100;

const BREAKING = "Breaking changes";
const DEPENDENCIES = "Dependencies";
const OTHER = "Other changes";

/** Sections in reading order; the folded ones matter to maintainers only. */
const SECTIONS: readonly { title: string; folded: boolean }[] = [
  { title: BREAKING, folded: false },
  { title: "New features", folded: false },
  { title: "Bug fixes", folded: false },
  { title: "Performance", folded: false },
  { title: "Reverts", folded: false },
  { title: OTHER, folded: false },
  { title: "Documentation", folded: true },
  { title: "Maintenance", folded: true },
  { title: DEPENDENCIES, folded: true },
];

const TYPE_SECTIONS: Readonly<Record<string, string>> = {
  feat: "New features",
  fix: "Bug fixes",
  perf: "Performance",
  revert: "Reverts",
  docs: "Documentation",
  refactor: "Maintenance",
  style: "Maintenance",
  test: "Maintenance",
  build: "Maintenance",
  ci: "Maintenance",
  chore: "Maintenance",
};

/** `@types/node` in plain Markdown would mention a GitHub user. */
function escape(text: string): string {
  return text
    .split(/(`[^`]*`)/)
    .map((part, index) =>
      index % 2 === 1
        ? part
        : part
            .replaceAll("<", "&lt;")
            .replace(/(^|[\s(])(@[\w./-]*\w)/g, "$1`$2`"),
    )
    .join("");
}

function isNoise({ subject }: Commit): boolean {
  return (
    subject.startsWith("chore(release):") ||
    /^chore: sync \S+ into \S+/.test(subject)
  );
}

export function groupCommits(commits: readonly Commit[]): Map<string, Entry[]> {
  const groups = new Map<string, Entry[]>();

  for (const commit of commits) {
    if (isNoise(commit)) {
      continue;
    }

    const subject = commit.subject.replace(SKIP_TAG_PATTERN, "").trim();
    const match = SUBJECT_PATTERN.exec(subject);
    const type = match?.[1]?.toLowerCase() ?? "";
    const known = TYPE_SECTIONS[type];
    const scope = known === undefined ? null : (match?.[2] ?? null);
    const text = known === undefined ? subject : (match?.[4] ?? subject);

    const breaking =
      known !== undefined &&
      (match?.[3] === "!" || /^BREAKING[ -]CHANGE:/m.test(commit.body));

    let title = known ?? OTHER;

    if (breaking) {
      title = BREAKING;
    } else if (scope?.startsWith("deps") === true) {
      title = DEPENDENCIES;
    }

    const entry = {
      scope: title === DEPENDENCIES ? null : scope,
      text,
      hash: commit.hash,
    };

    groups.set(title, [...(groups.get(title) ?? []), entry]);
  }

  return groups;
}

function entryLines(entries: readonly Entry[]): string[] {
  const lines = entries.slice(0, MAX_ENTRIES).map(({ scope, text, hash }) => {
    const prefix = scope === null || scope === "" ? "" : `**${scope}:** `;

    return `- ${prefix}${escape(text)} (${hash})`;
  });

  if (entries.length > MAX_ENTRIES) {
    lines.push(`- _... and ${String(entries.length - MAX_ENTRIES)} more_`);
  }

  return lines;
}

export function commitNotes(commits: readonly Commit[]): string {
  const groups = groupCommits(commits);

  return SECTIONS.flatMap(({ title, folded }) => {
    const entries = groups.get(title);

    if (entries === undefined) {
      return [];
    }

    const lines = entryLines(entries).join("\n");

    return folded
      ? [
          `<details>\n<summary><b>${title}</b> (${String(entries.length)})</summary>\n\n${lines}\n\n</details>`,
        ]
      : [`### ${title}\n\n${lines}`];
  }).join("\n\n");
}

const BUMP_ORDER = ["Major", "Minor", "Patch"];

/**
 * The changeset entries of all packages, each listed once with the packages it
 * ships in (the CLI bundles the library, so most entries name both).
 */
export function packageHighlights(sections: readonly PackageSection[]): string {
  const entries = new Map<string, { rank: number; packages: string[] }>();

  for (const { name, section } of sections) {
    let rank = BUMP_ORDER.length - 1;
    let current: string[] = [];

    const flush = (): void => {
      const text = current.join("\n").trim();
      current = [];

      if (text === "" || text.startsWith("Updated dependencies")) {
        return;
      }

      const entry = entries.get(text) ?? { rank, packages: [] };
      const short = name.slice(name.indexOf("/") + 1);

      entry.rank = Math.min(entry.rank, rank);

      if (!entry.packages.includes(short)) {
        entry.packages.push(short);
      }

      entries.set(text, entry);
    };

    for (const line of section.split(/\r?\n/)) {
      const heading = /^### (Major|Minor|Patch) Changes/.exec(line);

      if (heading?.[1] !== undefined) {
        flush();
        rank = BUMP_ORDER.indexOf(heading[1]);
      } else if (line.startsWith("- ")) {
        flush();
        current.push(line.slice(2).replace(/^[0-9a-f]{7,40}: /, ""));
      } else if (current.length > 0) {
        current.push(line);
      }
    }

    flush();
  }

  return [...entries]
    .sort(([, a], [, b]) => a.rank - b.rank)
    .map(([text, { packages }]) => {
      const labels = packages.map((name) => `\`${name}\``).join(" ");

      return `- ${labels} · ${text.trimEnd()}`;
    })
    .join("\n");
}

export function versionTable(rows: readonly VersionRow[]): string {
  return [
    "| | Previous | This release |",
    "|---|---|---|",
    ...rows.map(({ name, previous, next }) => {
      const before = previous === null ? "-" : `\`${previous}\``;
      const after = next === null ? "unchanged" : `**\`${next}\`**`;

      return `| ${name} | ${before} | ${after} |`;
    }),
  ].join("\n");
}

//<editor-fold desc="Command" defaultstate="collapsed">

function git(...args: string[]): string {
  return execFileSync("git", args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    maxBuffer: 64 * 1024 * 1024,
  });
}

function readCommits(range: string): Commit[] {
  return git("log", "--no-merges", "--format=%h%x1f%s%x1f%b%x1e", range)
    .split("\x1e")
    .flatMap((record) => {
      const [hash = "", subject = "", body = ""] = record.trim().split("\x1f");

      return hash === "" ? [] : [{ hash, subject, body }];
    });
}

function packageData(): { rows: VersionRow[]; sections: PackageSection[] } {
  const packages = publicPackages(readPackages("."));
  const tags = git("tag", "--list").split("\n").filter(Boolean);
  const pending = pendingPackages(packages, tags);
  const sections: PackageSection[] = [];

  const rows = packages.map((pkg) => {
    const release = pending.find((item) => item.pkg.name === pkg.name);
    const name = `\`${pkg.name}\``;

    if (release === undefined) {
      return { name, previous: pkg.version, next: null };
    }

    const path = join(pkg.dir, "CHANGELOG.md");
    const section = existsSync(path)
      ? changelogSection(readFileSync(path, "utf8"), pkg.version)
      : null;

    if (section !== null) {
      sections.push({ name: pkg.name, section });
    }

    return { name, previous: release.previous, next: pkg.version };
  });

  return { rows, sections };
}

function hasNativeApp(tag: string): boolean {
  return (
    tag !== "" &&
    git("ls-tree", "--name-only", tag, "apps/native/package.json") !== ""
  );
}

function render(
  mode: "pr" | "release",
  options: { version: string; previous: string; range: string },
): string {
  const { version, previous, range } = options;
  const server = process.env.GITHUB_SERVER_URL ?? "https://github.com";
  const repository = process.env.GITHUB_REPOSITORY ?? "nykonhrytsyshyn/rhumb";
  const repositoryUrl = `${server}/${repository}`;
  const { rows, sections } = packageData();
  const highlights = packageHighlights(sections);
  const changes = commitNotes(readCommits(range));

  const parts = [
    mode === "release"
      ? `Rhumb **v${version}** - live at <https://rhumb.nykon.me>.`
      : `Built by **Releasing: Release PR** from \`dev\`. Merge with a **merge commit** - see [RELEASING.md](${repositoryUrl}/blob/dev/RELEASING.md).`,
    versionTable([
      {
        name: "Rhumb (site)",
        previous: previous === "" ? null : previous.replace(/^v/, ""),
        next: version,
      },
      ...["Rhumb Desktop (Windows, macOS, Linux)", "Rhumb Android"].map(
        (name) => ({
          name,
          previous: hasNativeApp(previous)
            ? previous.replace(/^v/, "")
            : null,
          next: version,
        }),
      ),
      ...rows,
    ]),
  ];

  if (highlights !== "") {
    parts.push(`## What's new in the packages\n\n${highlights}`);
  }

  parts.push(`## Changes\n\n${changes === "" ? "No commits." : changes}`);

  if (mode === "release" && previous !== "") {
    parts.push(
      `**Full changelog:** ${repositoryUrl}/compare/${previous}...v${version}`,
    );
  }

  return parts.join("\n\n");
}

//</editor-fold>

function main(): void {
  try {
    const { positionals, values } = parseArgs({
      args: process.argv.slice(2),
      allowPositionals: true,
      options: {
        version: { type: "string" },
        previous: { type: "string", default: "" },
        range: { type: "string" },
      },
    });

    const [mode] = positionals;
    const { version, previous, range } = values;

    if (
      (mode !== "pr" && mode !== "release") ||
      version === undefined ||
      range === undefined
    ) {
      throw new Error(
        "Usage: node .github/scripts/notes.ts <pr|release> --version <v> --range <a..b> [--previous <tag>]",
      );
    }

    console.log(render(mode, { version, previous, range }));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    console.error(`error: ${message}`);
    process.exitCode = 1;
  }
}

if (
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main();
}
