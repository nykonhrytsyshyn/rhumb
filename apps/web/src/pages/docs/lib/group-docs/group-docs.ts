import type { DocEntry, DocGroup } from "../doc-entry";

/** The pages gathered under their group titles, in order of appearance. */
export function groupDocs(entries: readonly DocEntry[]): readonly DocGroup[] {
  const groups = new Map<string, DocEntry[]>();

  for (const entry of entries) {
    groups.set(entry.group, [...(groups.get(entry.group) ?? []), entry]);
  }

  return [...groups.entries()].map(([title, items]) => ({
    title,
    entries: items,
  }));
}
