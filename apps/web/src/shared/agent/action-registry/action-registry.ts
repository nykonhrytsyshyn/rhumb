import { validate } from "../json-schema";
import type { ActionDescription, ActionResult, AgentAction } from "./action";

export interface InvokeOptions {
  readonly signal?: AbortSignal;
  readonly approve?: (
    action: ActionDescription,
    input: unknown,
  ) => Promise<boolean> | boolean;
  readonly beforeWrite?: (action: ActionDescription) => Promise<void> | void;
}

const NAME = /^[a-z][a-z0-9_]{0,63}$/;

function message(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function describe(action: AgentAction): ActionDescription {
  return {
    name: action.name,
    description: action.description,
    risk: action.risk,
    input: action.input,
  };
}

/**
 * The things the editor can be asked to do, by name and with a schema for the
 * input. The same list serves the assistant built into the site, tools in the
 * browser that speak WebMCP and anything else that wants to drive the page.
 */
export class ActionRegistry {
  private readonly actions = new Map<string, AgentAction>();
  private readonly listeners = new Set<() => void>();

  public register(...actions: readonly AgentAction[]): () => void {
    for (const action of actions) {
      if (!NAME.test(action.name)) {
        throw new Error(`"${action.name}" is not a valid action name`);
      }

      this.actions.set(action.name, action);
    }

    this.notify();

    return () => {
      for (const action of actions) {
        if (this.actions.get(action.name) === action) {
          this.actions.delete(action.name);
        }
      }

      this.notify();
    };
  }

  public list(): readonly ActionDescription[] {
    return [...this.actions.values()].map(describe);
  }

  public has(name: string): boolean {
    return this.actions.has(name);
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  }

  public async invoke(
    name: string,
    input: unknown,
    options: InvokeOptions = {},
  ): Promise<ActionResult> {
    const action = this.actions.get(name);

    if (action === undefined) {
      return { ok: false, error: `There is no action "${name}"` };
    }

    const problems = validate(action.input, input ?? {});

    if (problems.length > 0) {
      return { ok: false, error: `Invalid input: ${problems.join("; ")}` };
    }

    const signal = options.signal ?? new AbortController().signal;

    try {
      if (action.risk === "destructive") {
        const approved = await options.approve?.(describe(action), input);

        if (approved !== true) {
          return { ok: false, error: "The person did not approve this action" };
        }
      }

      if (action.risk !== "read") {
        await options.beforeWrite?.(describe(action));
      }

      signal.throwIfAborted();

      return { ok: true, value: await action.run(input ?? {}, signal) };
    } catch (error) {
      return { ok: false, error: message(error) };
    }
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }
}
