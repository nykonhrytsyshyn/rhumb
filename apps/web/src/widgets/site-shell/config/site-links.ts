import type { TranslationKey } from "@shared/i18n";

export interface SiteLink {
  readonly id: string;
  readonly label: TranslationKey;
  readonly path: string;
}

export const NAV_LINKS: readonly SiteLink[] = [
  { id: "overview", label: "site.nav.overview", path: "/about/" },
  { id: "docs", label: "site.nav.docs", path: "/docs/" },
];

export const EDITOR_PATH = "/";

export interface FooterLink extends SiteLink {
  readonly file?: boolean;
}

export interface FooterGroup {
  readonly title: TranslationKey;
  readonly links: readonly FooterLink[];
}

export const FOOTER_GROUPS: readonly FooterGroup[] = [
  {
    title: "site.footer.product",
    links: [
      { id: "editor", label: "site.footer.editor", path: EDITOR_PATH },
      { id: "overview", label: "site.footer.overview", path: "/about/" },
      {
        id: "standards",
        label: "site.footer.standards",
        path: "/docs/standards/",
      },
      { id: "export", label: "site.footer.export", path: "/docs/export/" },
    ],
  },
  {
    title: "site.footer.documentation",
    links: [
      {
        id: "start",
        label: "site.footer.quickStart",
        path: "/docs/getting-started/",
      },
      { id: "blocks", label: "site.footer.blocks", path: "/docs/blocks/" },
      { id: "lines", label: "site.footer.lines", path: "/docs/lines/" },
      {
        id: "errors",
        label: "site.footer.errors",
        path: "/docs/common-errors/",
      },
    ],
  },
  {
    title: "site.footer.ai",
    links: [
      {
        id: "agent-kit",
        label: "site.footer.agentKit",
        path: "/docs/ai-agents/",
      },
      { id: "llms", label: "site.footer.llms", path: "/llms.txt", file: true },
      {
        id: "llms-full",
        label: "site.footer.llmsFull",
        path: "/llms-full.txt",
        file: true,
      },
    ],
  },
];
