import type { JsonSchema } from "../json-schema";

/**
 * What an action may do. `read` changes nothing, `write` changes the work in
 * the editor (and can be undone), `destructive` removes something for good and
 * always needs the person's approval.
 */
export type ActionRisk = "read" | "write" | "destructive";

export interface AgentAction<Input = unknown, Output = unknown> {
  readonly name: string;
  readonly description: string;
  readonly risk: ActionRisk;
  readonly input: JsonSchema;
  readonly run: (input: Input, signal: AbortSignal) => Promise<Output> | Output;
}

export type ActionResult =
  | { readonly ok: true; readonly value: unknown }
  | { readonly ok: false; readonly error: string };

export interface ActionDescription {
  readonly name: string;
  readonly description: string;
  readonly risk: ActionRisk;
  readonly input: JsonSchema;
}

export function defineAction<Input, Output>(
  action: AgentAction<Input, Output>,
): AgentAction {
  return action as unknown as AgentAction;
}
