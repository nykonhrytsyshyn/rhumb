import type { JSX, ReactNode, Ref } from "react";

export interface NavBarProps {
  readonly children: ReactNode;
  readonly menuHost: Ref<HTMLDivElement>;
}

export function NavBar({ children, menuHost }: NavBarProps): JSX.Element {
  return (
    <nav
      className="pointer-events-none fixed inset-x-0 right-0 left-auto z-100 max-sm:bottom-0 sm:top-0 sm:w-full sm:max-w-100 sm:p-4"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex flex-row justify-between gap-3 px-3 py-3 *:pointer-events-auto sm:justify-end sm:gap-4">
        {children}
      </div>

      <div ref={menuHost} className="pointer-events-auto" />
    </nav>
  );
}
