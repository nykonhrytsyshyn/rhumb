import type { JSX } from "react";

import "@shared/styles/prose";

import { ArticleContent } from "./article-content";
import { ArticleShell, type ArticleShellProps } from "./article-shell";
import { ArticleToc } from "./article-toc";

export interface ArticleComponent {
  (props: ArticleShellProps): JSX.Element;
  Toc: typeof ArticleToc;
  Content: typeof ArticleContent;
}

export const Article: ArticleComponent = Object.assign(ArticleShell, {
  Toc: ArticleToc,
  Content: ArticleContent,
});
