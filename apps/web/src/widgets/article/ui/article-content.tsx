import type { JSX, ReactNode } from "react";

import "@shared/styles/prose";

export interface ArticleContentProps {
  readonly children: ReactNode;
}

export function ArticleContent({ children }: ArticleContentProps): JSX.Element {
  return (
    <article className="docs-prose min-w-0 px-6 pt-20 pb-14 md:px-10 lg:border-l lg:pt-24">
      {children}
    </article>
  );
}
