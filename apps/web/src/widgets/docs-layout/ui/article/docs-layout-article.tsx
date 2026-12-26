import type { JSX, ReactNode } from "react";

import "./docs-prose.css";

export interface DocsLayoutArticleProps {
  readonly children: ReactNode;
}

export function DocsLayoutArticle({
  children,
}: DocsLayoutArticleProps): JSX.Element {
  return (
    <article className="flex min-w-0 flex-col justify-between">
      {children}
    </article>
  );
}
