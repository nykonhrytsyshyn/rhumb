import type { JSX, ReactNode } from "react";

import "@shared/styles/prose";

export interface ArticleShellProps {
  readonly children: ReactNode;
}

export function ArticleShell({ children }: ArticleShellProps): JSX.Element {
  return (
    <div className="mx-auto grid max-w-7xl border-x lg:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)_16rem]">
      {children}
      <div aria-hidden="true" className="hidden border-l xl:block" />
    </div>
  );
}
