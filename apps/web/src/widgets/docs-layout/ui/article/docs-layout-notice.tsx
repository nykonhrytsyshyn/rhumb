import type { JSX, ReactNode } from "react";

export interface DocsLayoutNoticeProps {
  readonly children: ReactNode;
}

export function DocsLayoutNotice({
  children,
}: DocsLayoutNoticeProps): JSX.Element {
  return (
    <p className="mb-6 border bg-muted px-4 py-3 text-sm text-muted-foreground">
      {children}
    </p>
  );
}
