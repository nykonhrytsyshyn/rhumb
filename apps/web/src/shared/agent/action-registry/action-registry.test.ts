import { describe, expect, it, vi } from "vitest";

import type { AgentAction } from "./action";
import { ActionRegistry } from "./action-registry";

function action(overrides: Partial<AgentAction> = {}): AgentAction {
  return {
    name: "echo",
    description: "Returns its input",
    risk: "read",
    input: {
      type: "object",
      required: ["text"],
      properties: { text: { type: "string" } },
    },
    run: (input) => input,
    ...overrides,
  };
}

describe("ActionRegistry", () => {
  it("runs an action with a valid input", async () => {
    const registry = new ActionRegistry();

    registry.register(action());

    expect(await registry.invoke("echo", { text: "hi" })).toEqual({
      ok: true,
      value: { text: "hi" },
    });
  });

  it("explains an unknown action and a wrong input", async () => {
    const registry = new ActionRegistry();

    registry.register(action());

    expect(await registry.invoke("nope", {})).toEqual({
      ok: false,
      error: 'There is no action "nope"',
    });
    expect(await registry.invoke("echo", {})).toEqual({
      ok: false,
      error: "Invalid input: text is required",
    });
  });

  it("turns a thrown error into a result", async () => {
    const registry = new ActionRegistry();

    registry.register(
      action({
        run: () => {
          throw new Error("boom");
        },
      }),
    );

    expect(await registry.invoke("echo", { text: "x" })).toEqual({
      ok: false,
      error: "boom",
    });
  });

  it("refuses a destructive action unless it is approved", async () => {
    const registry = new ActionRegistry();
    const run = vi.fn(() => "done");

    registry.register(
      action({
        name: "wipe",
        risk: "destructive",
        input: { type: "object" },
        run,
      }),
    );

    expect((await registry.invoke("wipe", {})).ok).toBe(false);
    expect(
      (await registry.invoke("wipe", {}, { approve: () => false })).ok,
    ).toBe(false);
    expect(run).not.toHaveBeenCalled();
    expect(await registry.invoke("wipe", {}, { approve: () => true })).toEqual({
      ok: true,
      value: "done",
    });
  });

  it("saves before a write but not before a read", async () => {
    const registry = new ActionRegistry();
    const beforeWrite = vi.fn();

    registry.register(action(), action({ name: "set", risk: "write" }));

    await registry.invoke("echo", { text: "a" }, { beforeWrite });
    expect(beforeWrite).not.toHaveBeenCalled();
    await registry.invoke("set", { text: "a" }, { beforeWrite });
    expect(beforeWrite).toHaveBeenCalledTimes(1);
  });

  it("stops when the signal is aborted before the run", async () => {
    const registry = new ActionRegistry();
    const controller = new AbortController();

    registry.register(action({ name: "set", risk: "write" }));
    controller.abort();

    expect(
      (
        await registry.invoke(
          "set",
          { text: "a" },
          { signal: controller.signal },
        )
      ).ok,
    ).toBe(false);
  });

  it("lists, unregisters and tells listeners", () => {
    const registry = new ActionRegistry();
    const listener = vi.fn();

    registry.subscribe(listener);

    const remove = registry.register(action());

    expect(registry.list().map((item) => item.name)).toEqual(["echo"]);
    remove();
    expect(registry.has("echo")).toBe(false);
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("rejects an invalid name", () => {
    expect(() => {
      new ActionRegistry().register(action({ name: "Bad Name" }));
    }).toThrow();
  });
});
