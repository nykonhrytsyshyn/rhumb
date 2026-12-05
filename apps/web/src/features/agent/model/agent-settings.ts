export const AGENT_SETTINGS_KEY = "rhumb:agent:settings";

export interface AgentSettings {
  readonly providerId: string;
  readonly model: string;
  readonly baseUrl: string;
}

export const DEFAULT_AGENT_SETTINGS: AgentSettings = {
  providerId: "anthropic",
  model: "",
  baseUrl: "",
};

export function parseAgentSettings(raw: string | null): AgentSettings {
  if (raw === null) {
    return DEFAULT_AGENT_SETTINGS;
  }

  try {
    const value = JSON.parse(raw) as Record<string, unknown>;
    const text = (key: keyof AgentSettings): string => {
      const item = value[key];

      return typeof item === "string" ? item : DEFAULT_AGENT_SETTINGS[key];
    };

    return {
      providerId: text("providerId"),
      model: text("model"),
      baseUrl: text("baseUrl"),
    };
  } catch {
    return DEFAULT_AGENT_SETTINGS;
  }
}

export function loadAgentSettings(
  storage: Pick<Storage, "getItem"> = window.localStorage,
): AgentSettings {
  try {
    return parseAgentSettings(storage.getItem(AGENT_SETTINGS_KEY));
  } catch {
    return DEFAULT_AGENT_SETTINGS;
  }
}

export function saveAgentSettings(
  settings: AgentSettings,
  storage: Pick<Storage, "setItem"> = window.localStorage,
): void {
  try {
    storage.setItem(AGENT_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    /* the choice then lasts for this session only */
  }
}
