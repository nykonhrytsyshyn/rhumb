import type { JSX, ReactNode } from "react";

export interface DocsLayoutProseProps {
  readonly children: ReactNode;
}

export function DocsLayoutProse({
  children,
}: DocsLayoutProseProps): JSX.Element {
  return (
    <div className="docs-prose px-6 pt-10 pb-10 md:px-10 md:pb-14 lg:pt-24">
      {children}
    </div>
  );
}
