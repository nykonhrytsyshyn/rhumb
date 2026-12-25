import { useMemo, useSyncExternalStore } from "react";

import { agentActions } from "@shared/agent";

import { loadGuide } from "../../api/docs-actions";
import { createProvider } from "../../api/providers";
import { loadAgentSettings } from "../agent-settings";
import { keyVault } from "../key-vault";
import { buildSystemPrompt } from "../run-agent";
import { AgentSession, type AgentSnapshot } from "./agent-session";

export interface AgentController extends AgentSnapshot {
  readonly send: (text: string) => Promise<void>;
  readonly abort: () => void;
  readonly undo: () => Promise<boolean>;
  readonly reset: () => void;
}

export function useAgentSession(): AgentController {
  const session = useMemo(
    () => new AgentSession({ registry: agentActions, system: "" }),
    [],
  );

  const snapshot = useSyncExternalStore(session.subscribe, session.getSnapshot);

  return {
    ...snapshot,
    send: async (text) => {
      const settings = loadAgentSettings();
      const provider = createProvider(
        settings,
        keyVault().get(settings.providerId),
      );

      session.setSystem(buildSystemPrompt(await loadGuide()));
      await session.send(provider, text);
    },
    abort: () => {
      session.abort();
    },
    undo: () => session.undo(),
    reset: () => {
      session.reset();
    },
  };
}
