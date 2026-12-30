import {
  type CSSProperties,
  type JSX,
  type ReactNode,
  useMemo,
  useRef,
  useState,
} from "react";

import { cn } from "@shared/lib/cn";
import { type SheetSnap } from "@shared/lib/use-sheet-gestures";

import {
  EditorPanelContext,
  MOBILE_DEFAULT,
  type PanelSize,
  panelWidth,
  useBlurOnClose,
} from "../model";

export interface EditorPanelShellProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly defaultTab: string;
  readonly size: PanelSize;
  readonly editing: boolean;
  readonly children: ReactNode;
}

export function EditorPanelShell({
  open,
  onOpenChange,
  defaultTab,
  size,
  editing,
  children,
}: EditorPanelShellProps): JSX.Element {
  const panelRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState(defaultTab);

  const [expanded, setExpanded] = useState(false);
  const shown = open || editing;
  const halfPercent = size.mobile ?? MOBILE_DEFAULT;
  const snap: SheetSnap = !shown
    ? "closed"
    : expanded && !editing
      ? "full"
      : "half";

  if (!open && expanded) {
    setExpanded(false);
  }

  useBlurOnClose(panelRef, open);

  const value = useMemo(
    () => ({
      open,
      snap,
      onSnapChange: (next: SheetSnap) => {
        setExpanded(next === "full");
        onOpenChange(next !== "closed");
      },
      panelRef,
      halfPercent,
      activeTab,
      setActiveTab,
    }),
    [open, snap, onOpenChange, halfPercent, activeTab],
  );

  return (
    <EditorPanelContext.Provider value={value}>
      <aside
        ref={panelRef}
        data-open={shown}
        data-snap={snap}
        data-editing={editing}
        style={
          {
            "--panel-height": `${String(halfPercent)}%`,
            "--panel-width":
              size.desktop === null ? undefined : panelWidth(size.desktop),
          } as CSSProperties
        }
        className={cn(
          "z-sheet flex shrink-0 flex-col overflow-hidden bg-background",

          // Mobile: reveal the panel by translating it, grow it when full
          "absolute inset-x-0 bottom-0 h-(--panel-height) border-t",
          "translate-y-[calc(100%-2.5rem-env(safe-area-inset-bottom))]",
          "max-md:moz:translate-y-[calc(100%-2.5rem)]",
          "transition-[translate,height] duration-300 ease-out",
          "max-md:data-[snap=full]:h-[calc(100%-max(var(--top-inset),env(safe-area-inset-top)))]",
          "data-[open=true]:translate-y-0",
          "motion-reduce:transition-none",

          // Desktop: static height, reveal the panel by changing its width
          "md:static md:h-full md:w-0 md:translate-y-0",
          "md:rounded-none md:border-t-0 md:border-r",
          "md:transition-[width] md:duration-300 md:ease-out",
          "md:data-[open=false]:border-r-0",
          "md:data-[open=true]:h-full",
          "md:data-[open=true]:w-(--panel-width,min(33.333vw,36rem))",
          "data-[editing=true]:transition-none!",
          "md:motion-reduce:transition-none",
        )}
      >
        {children}
      </aside>
    </EditorPanelContext.Provider>
  );
}
