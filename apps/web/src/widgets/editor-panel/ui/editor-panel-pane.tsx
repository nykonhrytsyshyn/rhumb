import type { JSX, ReactNode } from "react";

import { cn } from "@shared/lib/cn";
import { TabsContent } from "@shared/ui/tabs";

export interface EditorPanelPaneProps {
  readonly value: string;
  readonly fill?: boolean;
  readonly children: ReactNode;
}

export function EditorPanelPane({
  value,
  fill = false,
  children,
}: EditorPanelPaneProps): JSX.Element {
  return (
    <TabsContent
      value={value}
      className={cn(
        "duration-200 ease-out data-ending-style:hidden motion-reduce:animate-none",
        "data-[activation-direction=left]:animate-in data-[activation-direction=left]:fade-in data-[activation-direction=left]:slide-in-from-left-8",
        "data-[activation-direction=right]:animate-in data-[activation-direction=right]:fade-in data-[activation-direction=right]:slide-in-from-right-8",
        fill && "flex min-h-0 flex-1 flex-col",
      )}
    >
      {children}
    </TabsContent>
  );
}
