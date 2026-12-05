import { useEffect } from "react";

import { bindWebMcp, docsActions } from "@features/agent";

import { agentActions } from "@shared/agent";

export function useAgentSurface(): void {
  useEffect(() => {
    const unregister = agentActions.register(...docsActions());
    const unbind = bindWebMcp(agentActions);

    return () => {
      unbind();
      unregister();
    };
  }, []);
}
