import type { JSX, ReactNode } from "react";

import { Label } from "@shared/ui/label";

export interface SettingRowProps {
  readonly title: string;
  readonly description: string;
  readonly htmlFor?: string;
  readonly badge?: ReactNode;
  readonly children: ReactNode;
}

export function SettingRow({
  title,
  description,
  htmlFor,
  badge,
  children,
}: SettingRowProps): JSX.Element {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <Label htmlFor={htmlFor}>{title}</Label>
          {badge}
        </div>

        <p className="text-xs text-muted-foreground">{description}</p>
      </div>

      <div className="shrink-0">{children}</div>
    </div>
  );
}
