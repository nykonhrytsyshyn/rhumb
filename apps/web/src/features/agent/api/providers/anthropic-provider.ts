import {
  type AgentMessage,
  type FetchLike,
  type LlmProvider,
  type ProviderConfig,
  type ProviderRequest,
  type ProviderResponse,
  type StopReason,
  type ToolCall,
} from "../../model/run-agent";
import { asArray, asRecord, asString, readJson } from "./read-response";

const VERSION = "2023-06-01";
const DEFAULT_MAX_TOKENS = 4096;

function toContent(message: AgentMessage): unknown {
  switch (message.role) {
    case "user":
      return { role: "user", content: message.text };
    case "assistant":
      return {
        role: "assistant",
        content: [
          ...(message.text === ""
            ? []
            : [{ type: "text", text: message.text }]),
          ...message.toolCalls.map((call) => ({
            type: "tool_use",
            id: call.id,
            name: call.name,
            input: call.input,
          })),
        ],
      };
    case "tool":
      return {
        role: "user",
        content: message.results.map((result) => ({
          type: "tool_result",
          tool_use_id: result.callId,
          content: result.content,
          is_error: result.isError,
        })),
      };
  }
}

function stopOf(reason: string): StopReason {
  switch (reason) {
    case "end_turn":
    case "stop_sequence":
      return "end";
    case "tool_use":
      return "tools";
    case "max_tokens":
      return "length";
    default:
      return "other";
  }
}

export class AnthropicProvider implements LlmProvider {
  public readonly id = "anthropic";
  private readonly config: ProviderConfig;
  private readonly request: FetchLike;

  public constructor(
    config: ProviderConfig,
    request: FetchLike = (input, init) => fetch(input, init),
  ) {
    this.config = config;
    this.request = request;
  }

  private headers(): Record<string, string> {
    return {
      "content-type": "application/json",
      "x-api-key": this.config.apiKey,
      "anthropic-version": VERSION,
      "anthropic-dangerous-direct-browser-access": "true",
    };
  }

  public async complete(request: ProviderRequest): Promise<ProviderResponse> {
    const body = await readJson(
      await this.request(`${this.config.baseUrl}/v1/messages`, {
        method: "POST",
        headers: this.headers(),
        signal: request.signal ?? null,
        body: JSON.stringify({
          model: this.config.model,
          max_tokens: this.config.maxTokens ?? DEFAULT_MAX_TOKENS,
          system: request.system,
          messages: request.messages.map(toContent),
          tools: request.tools.map((tool) => ({
            name: tool.name,
            description: tool.description,
            input_schema: tool.inputSchema,
          })),
        }),
      }),
    );
    const record = asRecord(body);
    const blocks = asArray(record.content).map(asRecord);
    const usage = asRecord(record.usage);
    const toolCalls: ToolCall[] = blocks
      .filter((block) => block.type === "tool_use")
      .map((block) => ({
        id: asString(block.id),
        name: asString(block.name),
        input: block.input ?? {},
      }));

    return {
      text: blocks
        .filter((block) => block.type === "text")
        .map((block) => asString(block.text))
        .join(""),
      toolCalls,
      stop: stopOf(asString(record.stop_reason)),
      usage: {
        inputTokens: Number(usage.input_tokens ?? 0),
        outputTokens: Number(usage.output_tokens ?? 0),
      },
    };
  }

  public async listModels(signal?: AbortSignal): Promise<readonly string[]> {
    const body = await readJson(
      await this.request(`${this.config.baseUrl}/v1/models?limit=100`, {
        method: "GET",
        headers: this.headers(),
        signal: signal ?? null,
      }),
    );

    return asArray(asRecord(body).data)
      .map((item) => asString(asRecord(item).id))
      .filter((id) => id !== "");
  }
}
