export interface DocsNavItem {
  readonly key: string;
  readonly title: string;
  readonly to: string;
  readonly active: boolean;
}

export interface DocsNavGroup {
  readonly title: string;
  readonly items: readonly DocsNavItem[];
}
