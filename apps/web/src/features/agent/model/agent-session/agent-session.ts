import type { ActionDescription, ActionRegistry } from "@shared/agent";

import type { AgentMessage, LlmProvider } from "../run-agent";
import { type AgentEvent, runAgent } from "../run-agent";

export type AgentStatus = "idle" | "running" | "error";

export interface PendingApproval {
  readonly action: ActionDescription;
  readonly input: unknown;
  readonly respond: (approved: boolean) => void;
}

export interface AgentSnapshot {
  readonly messages: readonly AgentMessage[];
  readonly status: AgentStatus;
  readonly error: string | null;
  readonly approval: PendingApproval | null;
  readonly canUndo: boolean;
}

export interface AgentSessionOptions {
  readonly registry: ActionRegistry;
  readonly system: string;
  readonly maxSteps?: number;
}

interface Checkpoint {
  readonly source: string;
  readonly profileId: string;
}

/**
 * A conversation with the assistant. It keeps the history, asks the person
 * before anything is removed for good, and remembers how the diagram looked
 * before the assistant's first change so that the change can be undone.
 */
export class AgentSession {
  private messages: readonly AgentMessage[] = [];
  private status: AgentStatus = "idle";
  private error: string | null = null;
  private approval: PendingApproval | null = null;
  private checkpoint: Checkpoint | undefined;
  private controller: AbortController | undefined;
  private system: string;
  private snapshot: AgentSnapshot;
  private readonly listeners = new Set<() => void>();

  private readonly options: AgentSessionOptions;

  public constructor(options: AgentSessionOptions) {
    this.options = options;
    this.system = options.system;
    this.snapshot = this.build();
  }

  public readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  };

  public readonly getSnapshot = (): AgentSnapshot => this.snapshot;

  public async send(
    provider: LlmProvider,
    text: string,
    onEvent?: (event: AgentEvent) => void,
  ): Promise<void> {
    if (this.status === "running") {
      throw new Error("The assistant is still working");
    }

    this.controller = new AbortController();
    this.checkpoint = undefined;
    this.error = null;
    this.status = "running";
    this.messages = [...this.messages, { role: "user", text }];
    this.publish();

    try {
      const run = await runAgent({
        provider,
        registry: this.options.registry,
        system: this.system,
        history: this.messages.slice(0, -1),
        userText: text,
        signal: this.controller.signal,
        ...(this.options.maxSteps === undefined
          ? {}
          : { maxSteps: this.options.maxSteps }),
        approve: (action, input) => this.ask(action, input),
        beforeWrite: () => this.save(),
        onEvent: (event) => {
          onEvent?.(event);
        },
      });

      this.messages = run.messages;
      this.status = "idle";
    } catch (error) {
      this.status = "error";
      this.error = error instanceof Error ? error.message : String(error);
    } finally {
      this.approval = null;
      this.controller = undefined;
      this.publish();
    }
  }

  public setSystem(system: string): void {
    this.system = system;
  }

  public abort(): void {
    this.approval?.respond(false);
    this.controller?.abort();
  }

  public reset(): void {
    this.abort();
    this.messages = [];
    this.error = null;
    this.status = "idle";
    this.checkpoint = undefined;
    this.publish();
  }

  public async undo(): Promise<boolean> {
    const checkpoint = this.checkpoint;

    if (checkpoint === undefined) {
      return false;
    }

    const { registry } = this.options;
    const profile = await registry.invoke("profile_select", {
      id: checkpoint.profileId,
    });
    const source = await registry.invoke("diagram_set_source", {
      source: checkpoint.source,
    });

    if (source.ok && profile.ok) {
      this.checkpoint = undefined;
      this.publish();
    }

    return source.ok && profile.ok;
  }

  private async save(): Promise<void> {
    if (this.checkpoint !== undefined) {
      return;
    }

    const current = await this.options.registry.invoke("diagram_get", {});

    if (
      current.ok &&
      typeof current.value === "object" &&
      current.value !== null
    ) {
      const { source, profileId } = current.value as Record<string, unknown>;

      if (typeof source === "string" && typeof profileId === "string") {
        this.checkpoint = { source, profileId };
        this.publish();
      }
    }
  }

  private ask(action: ActionDescription, input: unknown): Promise<boolean> {
    return new Promise((resolve) => {
      this.approval = {
        action,
        input,
        respond: (approved) => {
          this.approval = null;
          this.publish();
          resolve(approved);
        },
      };
      this.publish();
    });
  }

  private build(): AgentSnapshot {
    return {
      messages: this.messages,
      status: this.status,
      error: this.error,
      approval: this.approval,
      canUndo: this.checkpoint !== undefined,
    };
  }

  private publish(): void {
    this.snapshot = this.build();

    for (const listener of this.listeners) {
      listener();
    }
  }
}
