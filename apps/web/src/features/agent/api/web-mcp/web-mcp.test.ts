import { describe, expect, it, vi } from "vitest";

import { ActionRegistry, defineAction } from "@shared/agent";

import { bindWebMcp } from "./web-mcp";

function actions(): ActionRegistry {
  const registry = new ActionRegistry();

  registry.register(
    defineAction({
      name: "look",
      description: "Reads",
      risk: "read",
      input: { type: "object" },
      run: () => 1,
    }),
    defineAction({
      name: "wipe",
      description: "Deletes",
      risk: "destructive",
      input: { type: "object" },
      run: () => 1,
    }),
  );

  return registry;
}

describe("bindWebMcp", () => {
  it("does nothing where the browser has no model context", () => {
    expect(() => {
      bindWebMcp(actions(), {})();
    }).not.toThrow();
  });

  it("offers reads and writes but never a destructive action", async () => {
    const registered: {
      name: string;
      execute: (input: Record<string, unknown>) => Promise<unknown>;
    }[] = [];
    const unregisterTool = vi.fn();
    const registry = actions();
    const unbind = bindWebMcp(registry, {
      modelContext: {
        registerTool: (tool: {
          name: string;
          execute: (input: Record<string, unknown>) => Promise<unknown>;
        }) => registered.push(tool),
        unregisterTool,
      },
    });

    expect(registered.map((tool) => tool.name)).toEqual(["look"]);
    expect(await registered[0]?.execute({})).toEqual({
      content: [{ type: "text", text: "1" }],
    });

    registry.register(
      defineAction({
        name: "later",
        description: "Added later",
        risk: "write",
        input: { type: "object" },
        run: () => 2,
      }),
    );
    expect(registered.map((tool) => tool.name)).toEqual(["look", "later"]);

    unbind();
    expect(unregisterTool).toHaveBeenCalledTimes(2);
  });
});
