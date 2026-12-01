import type { TranslationKey } from "@shared/i18n";

export const LANDING_SECTIONS = [
  { id: "overview", label: "site.rail.overview" },
  { id: "editor", label: "site.rail.editor" },
  { id: "blocks", label: "site.rail.blocks" },
  { id: "standards", label: "site.rail.standards" },
  { id: "principles", label: "site.rail.principles" },
  { id: "agents", label: "site.rail.agents" },
  { id: "start", label: "site.rail.start" },
] as const satisfies readonly { id: string; label: TranslationKey }[];

export type LandingSectionId = (typeof LANDING_SECTIONS)[number]["id"];

/** `02`, `03`...: the number printed before a section's name. */
export function sectionNumber(id: LandingSectionId): string {
  const index = LANDING_SECTIONS.findIndex((section) => section.id === id);

  return String(index + 1).padStart(2, "0");
}
