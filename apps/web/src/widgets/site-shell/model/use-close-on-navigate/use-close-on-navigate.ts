import { useEffect } from "react";

import { useRouterState } from "@tanstack/react-router";

/** Calls `close` whenever the address changes. */
export function useCloseOnNavigate(close: () => void): void {
  const href = useRouterState({ select: (state) => state.location.href });

  useEffect(() => {
    close();
  }, [href, close]);
}
