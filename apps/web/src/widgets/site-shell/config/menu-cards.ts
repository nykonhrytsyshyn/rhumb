import type { TranslationKey } from "@shared/i18n";

export type MenuArtId =
  "editor" | "overview" | "docs" | "standards" | "blocks" | "agents";

export interface MenuCard {
  readonly id: MenuArtId;
  readonly path: string;
  readonly title: TranslationKey;
  readonly text: TranslationKey;
  readonly primary?: boolean;
}

export const MENU_CARDS: readonly MenuCard[] = [
  {
    id: "editor",
    path: "/",
    title: "site.menu.cards.editor.title",
    text: "site.menu.cards.editor.text",
    primary: true,
  },
  {
    id: "overview",
    path: "/about/",
    title: "site.menu.cards.overview.title",
    text: "site.menu.cards.overview.text",
  },
  {
    id: "docs",
    path: "/docs/",
    title: "site.menu.cards.docs.title",
    text: "site.menu.cards.docs.text",
  },
  {
    id: "standards",
    path: "/docs/standards/",
    title: "site.menu.cards.standards.title",
    text: "site.menu.cards.standards.text",
  },
  {
    id: "blocks",
    path: "/docs/blocks/",
    title: "site.menu.cards.blocks.title",
    text: "site.menu.cards.blocks.text",
  },
  {
    id: "agents",
    path: "/docs/ai-agents/",
    title: "site.menu.cards.agents.title",
    text: "site.menu.cards.agents.text",
  },
];

export interface MenuFileLink {
  readonly id: string;
  readonly label: TranslationKey;
  readonly path: string;
  readonly external?: boolean;
}

export const MENU_FILE_LINKS: readonly MenuFileLink[] = [
  { id: "llms", label: "site.footer.llms", path: "/llms.txt" },
  { id: "llms-full", label: "site.footer.llmsFull", path: "/llms-full.txt" },
  {
    id: "security",
    label: "site.footer.security",
    path: "/.well-known/security.txt",
  },
];
