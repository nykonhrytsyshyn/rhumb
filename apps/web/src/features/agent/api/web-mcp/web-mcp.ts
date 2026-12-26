import {
  type ActionDescription,
  type ActionRegistry,
  stringify,
} from "@shared/agent";

interface ToolResponse {
  readonly content: readonly { readonly type: "text"; readonly text: string }[];
  readonly isError?: boolean;
}

interface ModelContextTool {
  readonly name: string;
  readonly description: string;
  readonly inputSchema: unknown;
  readonly annotations: { readonly readOnlyHint: boolean };
  readonly execute: (input: Record<string, unknown>) => Promise<ToolResponse>;
}

interface ModelContext {
  readonly registerTool: (tool: ModelContextTool) => unknown;
  readonly unregisterTool?: (name: string) => void;
}

function modelContextOf(target: object): ModelContext | undefined {
  const candidate = (target as { readonly modelContext?: ModelContext })
    .modelContext;

  return typeof candidate?.registerTool === "function" ? candidate : undefined;
}

/**
 * Offers the registry to agents that live in the browser (Chrome's WebMCP):
 * everything that reads or changes the editor, nothing that deletes. Does
 * nothing where the browser has no such interface. Returns a function that
 * takes the tools back.
 */
export function bindWebMcp(
  registry: ActionRegistry,
  target: object = navigator,
): () => void {
  const context = modelContextOf(target);

  if (context === undefined) {
    return () => undefined;
  }

  const exposed = new Map<string, unknown>();

  const expose = (action: ActionDescription): void => {
    const handle = context.registerTool({
      name: action.name,
      description: action.description,
      inputSchema: action.input,
      annotations: { readOnlyHint: action.risk === "read" },
      execute: async (input) => {
        const result = await registry.invoke(action.name, input);

        return {
          content: [
            {
              type: "text",
              text: stringify(
                result.ok ? result.value : { error: result.error },
              ),
            },
          ],
          ...(result.ok ? {} : { isError: true }),
        };
      },
    });

    exposed.set(action.name, handle);
  };

  const drop = (name: string): void => {
    const handle = exposed.get(name) as
      { readonly unregister?: () => void } | undefined;

    if (typeof handle?.unregister === "function") {
      handle.unregister();
    } else {
      context.unregisterTool?.(name);
    }

    exposed.delete(name);
  };

  const sync = (): void => {
    const wanted = registry
      .list()
      .filter((action) => action.risk !== "destructive");
    const names = new Set(wanted.map((action) => action.name));

    for (const name of [...exposed.keys()]) {
      if (!names.has(name)) {
        drop(name);
      }
    }

    for (const action of wanted) {
      if (!exposed.has(action.name)) {
        expose(action);
      }
    }
  };

  sync();

  const unsubscribe = registry.subscribe(sync);

  return () => {
    unsubscribe();

    for (const name of [...exposed.keys()]) {
      drop(name);
    }
  };
}
