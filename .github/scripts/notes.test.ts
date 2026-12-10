import { describe, expect, it } from "vitest";

import {
  commitNotes,
  groupCommits,
  packageHighlights,
  versionTable,
} from "./notes.ts";

function commit(subject: string, body = "", hash = "abc1234") {
  return { hash, subject, body };
}

describe("groupCommits", () => {
  it("sorts conventional commits into sections", () => {
    const groups = groupCommits([
      commit("feat(cli): add a command"),
      commit("fix: keep the line whole [ci-skip]"),
      commit("chore(deps-dev): bump the dev-tooling group"),
      commit("refactor!: drop legacy profiles"),
      commit("feat: new config", "BREAKING CHANGE: the old one is gone"),
      commit("Update README"),
    ]);

    expect(groups.get("New features")?.[0]?.scope).toBe("cli");
    expect(groups.get("Bug fixes")?.[0]?.text).toBe("keep the line whole");
    expect(groups.get("Dependencies")).toHaveLength(1);
    expect(groups.get("Breaking changes")).toHaveLength(2);
    expect(groups.get("Other changes")?.[0]?.text).toBe("Update README");
  });

  it("drops the commits the release automation makes", () => {
    const groups = groupCommits([
      commit("chore(release): v26.12.4"),
      commit("chore: sync release into dev [ci-skip]"),
    ]);

    expect(groups.size).toBe(0);
  });
});

describe("commitNotes", () => {
  it("never mentions a user by accident", () => {
    expect(commitNotes([commit("fix: bump @types/node")])).toContain(
      "bump `@types/node` (abc1234)",
    );
  });

  it("folds maintenance away", () => {
    expect(commitNotes([commit("ci: tune")])).toContain(
      "<summary><b>Maintenance</b> (1)</summary>",
    );
  });
});

describe("packageHighlights", () => {
  it("lists a shared changeset once, biggest bump first", () => {
    const section =
      "### Minor Changes\n\n- 1a2b3c4: Add links\n  with details\n\n" +
      "### Patch Changes\n\n- Fix text\n- Updated dependencies [1a2b3c4]";

    expect(
      packageHighlights([
        { name: "@nykon/rhumb", section },
        { name: "@nykon/rhumb-cli", section },
      ]),
    ).toBe(
      "- `rhumb` `rhumb-cli` · Add links\n  with details\n" +
        "- `rhumb` `rhumb-cli` · Fix text",
    );
  });
});

describe("versionTable", () => {
  it("shows every version once", () => {
    expect(
      versionTable([
        { name: "Rhumb", previous: "26.12.3", next: "26.12.4" },
        { name: "lib", previous: "0.1.1", next: null },
      ]),
    ).toContain(
      "| Rhumb | `26.12.3` | **`26.12.4`** |\n| lib | `0.1.1` | unchanged |",
    );
  });
});
