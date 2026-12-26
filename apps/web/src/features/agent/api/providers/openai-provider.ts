import {
  type AgentMessage,
  type FetchLike,
  type LlmProvider,
  type ProviderConfig,
  type ProviderRequest,
  type ProviderResponse,
  type StopReason,
} from "../../model/run-agent";
import {
  asArray,
  asRecord,
  asString,
  parseArguments,
  readJson,
} from "./read-response";

function toMessages(
  system: string,
  messages: readonly AgentMessage[],
): unknown[] {
  return [
    { role: "system", content: system },
    ...messages.flatMap((message): unknown[] => {
      switch (message.role) {
        case "user":
          return [{ role: "user", content: message.text }];
        case "assistant":
          return [
            {
              role: "assistant",
              content: message.text === "" ? null : message.text,
              ...(message.toolCalls.length === 0
                ? {}
                : {
                    tool_calls: message.toolCalls.map((call) => ({
                      id: call.id,
                      type: "function",
                      function: {
                        name: call.name,
                        arguments: JSON.stringify(call.input),
                      },
                    })),
                  }),
            },
          ];
        case "tool":
          return message.results.map((result) => ({
            role: "tool",
            tool_call_id: result.callId,
            content: result.content,
          }));
      }
    }),
  ];
}

function stopOf(reason: string): StopReason {
  switch (reason) {
    case "stop":
      return "end";
    case "tool_calls":
    case "function_call":
      return "tools";
    case "length":
      return "length";
    default:
      return "other";
  }
}

export class OpenAiProvider implements LlmProvider {
  public readonly id: string;
  private readonly config: ProviderConfig;
  private readonly request: FetchLike;

  public constructor(
    config: ProviderConfig,
    id = "openai",
    request: FetchLike = (input, init) => fetch(input, init),
  ) {
    this.id = id;
    this.config = config;
    this.request = request;
  }

  private headers(): Record<string, string> {
    return {
      "content-type": "application/json",
      ...(this.config.apiKey === ""
        ? {}
        : { authorization: `Bearer ${this.config.apiKey}` }),
    };
  }

  public async complete(request: ProviderRequest): Promise<ProviderResponse> {
    const body = await readJson(
      await this.request(`${this.config.baseUrl}/chat/completions`, {
        method: "POST",
        headers: this.headers(),
        signal: request.signal ?? null,
        body: JSON.stringify({
          model: this.config.model,
          messages: toMessages(request.system, request.messages),
          ...(this.config.maxTokens === undefined
            ? {}
            : { max_tokens: this.config.maxTokens }),
          ...(request.tools.length === 0
            ? {}
            : {
                tools: request.tools.map((tool) => ({
                  type: "function",
                  function: {
                    name: tool.name,
                    description: tool.description,
                    parameters: tool.inputSchema,
                  },
                })),
              }),
        }),
      }),
    );
    const record = asRecord(body);
    const choice = asRecord(asArray(record.choices)[0]);
    const message = asRecord(choice.message);
    const usage = asRecord(record.usage);

    return {
      text: asString(message.content),
      toolCalls: asArray(message.tool_calls).map((raw) => {
        const call = asRecord(raw);
        const fn = asRecord(call.function);

        return {
          id: asString(call.id),
          name: asString(fn.name),
          input: parseArguments(fn.arguments),
        };
      }),
      stop: stopOf(asString(choice.finish_reason)),
      usage: {
        inputTokens: Number(usage.prompt_tokens ?? 0),
        outputTokens: Number(usage.completion_tokens ?? 0),
      },
    };
  }

  public async listModels(signal?: AbortSignal): Promise<readonly string[]> {
    const body = await readJson(
      await this.request(`${this.config.baseUrl}/models`, {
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
