import type { JsonSchema } from "@shared/agent";

export interface ToolCall {
  readonly id: string;
  readonly name: string;
  readonly input: unknown;
}

export interface ToolResult {
  readonly callId: string;
  readonly name: string;
  readonly content: string;
  readonly isError: boolean;
}

export type AgentMessage =
  | { readonly role: "user"; readonly text: string }
  | {
      readonly role: "assistant";
      readonly text: string;
      readonly toolCalls: readonly ToolCall[];
    }
  | { readonly role: "tool"; readonly results: readonly ToolResult[] };

export interface ToolSpec {
  readonly name: string;
  readonly description: string;
  readonly inputSchema: JsonSchema;
}

export interface ProviderRequest {
  readonly system: string;
  readonly messages: readonly AgentMessage[];
  readonly tools: readonly ToolSpec[];
  readonly signal?: AbortSignal | undefined;
}

export type StopReason = "end" | "tools" | "length" | "other";

export interface ProviderResponse {
  readonly text: string;
  readonly toolCalls: readonly ToolCall[];
  readonly stop: StopReason;
  readonly usage?: {
    readonly inputTokens: number;
    readonly outputTokens: number;
  };
}

export interface LlmProvider {
  readonly id: string;
  complete: (request: ProviderRequest) => Promise<ProviderResponse>;
  listModels: (signal?: AbortSignal) => Promise<readonly string[]>;
}

export class ProviderError extends Error {
  public readonly status: number | undefined;

  public constructor(message: string, status?: number) {
    super(message);
    this.name = "ProviderError";
    this.status = status;
  }
}

export interface ProviderConfig {
  readonly apiKey: string;
  readonly model: string;
  readonly baseUrl: string;
  readonly maxTokens?: number;
}

export type FetchLike = (input: string, init: RequestInit) => Promise<Response>;
