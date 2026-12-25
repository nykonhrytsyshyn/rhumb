import type { AgentSettings } from "../../model/agent-settings";
import type { LlmProvider } from "../../model/run-agent";
import { AnthropicProvider } from "./anthropic-provider";
import { OpenAiProvider } from "./openai-provider";
import { presetOf } from "./provider-presets";

/** Builds the client for the chosen service, or says what is missing. */
export function createProvider(
  settings: AgentSettings,
  apiKey: string | null,
): LlmProvider {
  const preset = presetOf(settings.providerId);

  if (preset === undefined) {
    throw new Error(`Unknown provider "${settings.providerId}"`);
  }

  if (settings.model.trim() === "") {
    throw new Error("Choose a model first");
  }

  if (!preset.keyOptional && (apiKey === null || apiKey === "")) {
    throw new Error(`Enter the API key for ${preset.label}`);
  }

  const baseUrl = (
    settings.baseUrl.trim() === "" ? preset.baseUrl : settings.baseUrl
  ).replace(/\/+$/, "");

  if (baseUrl === "") {
    throw new Error("Enter the address of the service");
  }

  const config = {
    apiKey: apiKey ?? "",
    model: settings.model.trim(),
    baseUrl,
  };

  return preset.kind === "anthropic"
    ? new AnthropicProvider(config)
    : new OpenAiProvider(config, preset.id);
}
