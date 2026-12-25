import type { JSX } from "react";

import {
  DocsLayoutArticle,
  DocsLayoutNotice,
  DocsLayoutProse,
} from "./article";
import { DocsLayoutCode } from "./code";
import { DocsLayoutPager } from "./pager";
import { DocsLayoutShell, type DocsLayoutShellProps } from "./shell";
import { DocsLayoutSidebar } from "./sidebar";
import { DocsLayoutTable } from "./table";
import { DocsLayoutToc } from "./toc";

interface DocsLayoutComponent {
  (props: DocsLayoutShellProps): JSX.Element;
  Sidebar: typeof DocsLayoutSidebar;
  Article: typeof DocsLayoutArticle;
  Notice: typeof DocsLayoutNotice;
  Prose: typeof DocsLayoutProse;
  Code: typeof DocsLayoutCode;
  Table: typeof DocsLayoutTable;
  Pager: typeof DocsLayoutPager;
  Toc: typeof DocsLayoutToc;
}

export const DocsLayout: DocsLayoutComponent = Object.assign(DocsLayoutShell, {
  Sidebar: DocsLayoutSidebar,
  Article: DocsLayoutArticle,
  Notice: DocsLayoutNotice,
  Prose: DocsLayoutProse,
  Code: DocsLayoutCode,
  Table: DocsLayoutTable,
  Pager: DocsLayoutPager,
  Toc: DocsLayoutToc,
});
