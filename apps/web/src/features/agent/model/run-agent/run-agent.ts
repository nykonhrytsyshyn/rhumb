import {
  type ActionDescription,
  type ActionRegistry,
  type ActionResult,
  stringify,
} from "@shared/agent";

import type {
  AgentMessage,
  LlmProvider,
  StopReason,
  ToolCall,
  ToolResult,
  ToolSpec,
} from "./messages";

const DEFAULT_MAX_STEPS = 12;
const MAX_TOOL_CHARS = 12_000;

export type AgentEvent =
  | { readonly type: "assistant"; readonly text: string }
  | { readonly type: "tool-start"; readonly call: ToolCall }
  | {
      readonly type: "tool-end";
      readonly call: ToolCall;
      readonly result: ActionResult;
    };

export interface RunAgentOptions {
  readonly provider: LlmProvider;
  readonly registry: ActionRegistry;
  readonly system: string;
  readonly history: readonly AgentMessage[];
  readonly userText: string;
  readonly maxSteps?: number;
  readonly signal?: AbortSignal;
  readonly approve?: (
    action: ActionDescription,
    input: unknown,
  ) => Promise<boolean> | boolean;
  readonly beforeWrite?: (action: ActionDescription) => Promise<void> | void;
  readonly onEvent?: (event: AgentEvent) => void;
}

export interface AgentRun {
  readonly messages: readonly AgentMessage[];
  readonly text: string;
  readonly steps: number;
  readonly stop: StopReason | "max-steps" | "aborted";
}

function toSpecs(registry: ActionRegistry): readonly ToolSpec[] {
  return registry.list().map((action) => ({
    name: action.name,
    description: `${action.description}${action.risk === "destructive" ? " Needs the person's approval." : ""}`,
    inputSchema: action.input,
  }));
}

function render(result: ActionResult): string {
  const content = stringify(result.ok ? result.value : { error: result.error });

  return content.length > MAX_TOOL_CHARS
    ? `${content.slice(0, MAX_TOOL_CHARS)}... [cut: ${String(content.length - MAX_TOOL_CHARS)} more characters]`
    : content;
}

function isAbort(error: unknown, signal: AbortSignal | undefined): boolean {
  return (
    signal?.aborted === true ||
    (error instanceof DOMException && error.name === "AbortError")
  );
}

/**
 * One turn of the assistant: it answers, asks for tools, gets their results
 * and goes on until it has nothing left to ask for. A tool that fails returns
 * its error to the assistant, which can then correct itself.
 */
export async function runAgent(options: RunAgentOptions): Promise<AgentRun> {
  const { provider, registry, signal, onEvent } = options;
  const maxSteps = options.maxSteps ?? DEFAULT_MAX_STEPS;
  const messages: AgentMessage[] = [
    ...options.history,
    { role: "user", text: options.userText },
  ];
  let text = "";

  for (let step = 1; step <= maxSteps; step += 1) {
    let response;

    try {
      response = await provider.complete({
        system: options.system,
        messages,
        tools: toSpecs(registry),
        signal,
      });
    } catch (error) {
      if (isAbort(error, signal)) {
        return { messages, text, steps: step - 1, stop: "aborted" };
      }

      throw error;
    }

    text = response.text;
    messages.push({
      role: "assistant",
      text: response.text,
      toolCalls: response.toolCalls,
    });

    if (response.text !== "") {
      onEvent?.({ type: "assistant", text: response.text });
    }

    if (response.toolCalls.length === 0) {
      return { messages, text, steps: step, stop: response.stop };
    }

    const results: ToolResult[] = [];

    for (const call of response.toolCalls) {
      if (signal?.aborted === true) {
        results.push({
          callId: call.id,
          name: call.name,
          content: '{"error":"Cancelled"}',
          isError: true,
        });
        continue;
      }

      onEvent?.({ type: "tool-start", call });

      const result = await registry.invoke(call.name, call.input, {
        ...(signal === undefined ? {} : { signal }),
        ...(options.approve === undefined ? {} : { approve: options.approve }),
        ...(options.beforeWrite === undefined
          ? {}
          : { beforeWrite: options.beforeWrite }),
      });

      onEvent?.({ type: "tool-end", call, result });
      results.push({
        callId: call.id,
        name: call.name,
        content: render(result),
        isError: !result.ok,
      });
    }

    messages.push({ role: "tool", results });

    if (signal?.aborted === true) {
      return { messages, text, steps: step, stop: "aborted" };
    }
  }

  return { messages, text, steps: maxSteps, stop: "max-steps" };
}
