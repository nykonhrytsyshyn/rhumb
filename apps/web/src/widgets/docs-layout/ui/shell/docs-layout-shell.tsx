import type { JSX, ReactNode } from "react";

export interface DocsLayoutShellProps {
  readonly children: ReactNode;
}

export function DocsLayoutShell({
  children,
}: DocsLayoutShellProps): JSX.Element {
  return (
    <div className="mx-auto grid max-w-7xl border-x lg:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)_16rem]">
      {children}
    </div>
  );
}
