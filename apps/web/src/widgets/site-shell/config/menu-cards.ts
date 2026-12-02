import type { TranslationKey } from "@shared/i18n";

export type MenuCardId =
  "editor" | "overview" | "docs" | "standards" | "agents";

export interface MenuCard {
  readonly id: MenuCardId;
  readonly path: string;
  readonly title: TranslationKey;
  readonly text: TranslationKey;
  readonly image: string;
  readonly primary?: boolean;
  readonly wide?: boolean;
}

export const MENU_CARDS: readonly MenuCard[] = [
  {
    id: "editor",
    path: "/",
    title: "site.menu.cards.editor.title",
    text: "site.menu.cards.editor.text",
    image: "/assets/nav-cards/editor_512.webp",
    primary: true,
    wide: true,
  },
  {
    id: "overview",
    path: "/about/",
    title: "site.menu.cards.overview.title",
    text: "site.menu.cards.overview.text",
    image: "/assets/nav-cards/rhumb_512.webp",
  },
  {
    id: "docs",
    path: "/docs/",
    title: "site.menu.cards.docs.title",
    text: "site.menu.cards.docs.text",
    image: "/assets/nav-cards/documentation_512.webp",
  },
  {
    id: "standards",
    path: "/docs/standards/",
    title: "site.menu.cards.standards.title",
    text: "site.menu.cards.standards.text",
    image: "/assets/nav-cards/ruler_512.webp",
  },
  {
    id: "agents",
    path: "/docs/ai-agents/",
    title: "site.menu.cards.agents.title",
    text: "site.menu.cards.agents.text",
    image: "/assets/nav-cards/agent_512.webp",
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
