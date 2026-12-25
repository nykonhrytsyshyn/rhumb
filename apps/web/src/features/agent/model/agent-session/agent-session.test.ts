import { describe, expect, it } from "vitest";

import { ActionRegistry, defineAction } from "@shared/agent";

import type { LlmProvider, ProviderResponse } from "../run-agent";
import { AgentSession } from "./agent-session";

function provider(responses: readonly ProviderResponse[]): LlmProvider {
  let index = 0;

  return {
    id: "fake",
    complete: () => {
      const next = responses[index];

      index += 1;

      return next === undefined
        ? Promise.reject(new Error("The script ran out"))
        : Promise.resolve(next);
    },
    listModels: () => Promise.resolve([]),
  };
}

function editor(): {
  registry: ActionRegistry;
  state: { source: string; profileId: string };
} {
  const state = { source: "flowchart TD\nA", profileId: "gost" };
  const registry = new ActionRegistry();

  registry.register(
    defineAction({
      name: "diagram_get",
      description: "r",
      risk: "read",
      input: { type: "object" },
      run: () => ({ ...state }),
    }),
    defineAction<{ source: string }, unknown>({
      name: "diagram_set_source",
      description: "w",
      risk: "write",
      input: {
        type: "object",
        required: ["source"],
        properties: { source: { type: "string" } },
      },
      run: ({ source }) => {
        state.source = source;
      },
    }),
    defineAction<{ id: string }, unknown>({
      name: "profile_select",
      description: "w",
      risk: "write",
      input: {
        type: "object",
        required: ["id"],
        properties: { id: { type: "string" } },
      },
      run: ({ id }) => {
        state.profileId = id;
      },
    }),
    defineAction({
      name: "wipe",
      description: "d",
      risk: "destructive",
      input: { type: "object" },
      run: () => "gone",
    }),
  );

  return { registry, state };
}

describe("AgentSession", () => {
  it("restores the diagram as it was before the assistant's first change", async () => {
    const { registry, state } = editor();
    const session = new AgentSession({ registry, system: "s" });

    await session.send(
      provider([
        {
          text: "",
          stop: "tools",
          toolCalls: [
            { id: "1", name: "diagram_set_source", input: { source: "new" } },
          ],
        },
        {
          text: "",
          stop: "tools",
          toolCalls: [
            { id: "2", name: "diagram_set_source", input: { source: "newer" } },
          ],
        },
        { text: "done", stop: "end", toolCalls: [] },
      ]),
      "change it",
    );

    expect(state.source).toBe("newer");
    expect(session.getSnapshot().canUndo).toBe(true);
    expect(await session.undo()).toBe(true);
    expect(state).toEqual({ source: "flowchart TD\nA", profileId: "gost" });
    expect(session.getSnapshot().canUndo).toBe(false);
  });

  it("holds a destructive action until the person answers", async () => {
    const { registry } = editor();
    const session = new AgentSession({ registry, system: "s" });
    const turn = session.send(
      provider([
        {
          text: "",
          stop: "tools",
          toolCalls: [{ id: "1", name: "wipe", input: {} }],
        },
        { text: "ok", stop: "end", toolCalls: [] },
      ]),
      "delete",
    );

    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(session.getSnapshot().approval?.action.name).toBe("wipe");
    session.getSnapshot().approval?.respond(false);
    await turn;

    const tool = session
      .getSnapshot()
      .messages.find((message) => message.role === "tool");

    expect(tool?.role === "tool" ? tool.results[0]?.isError : undefined).toBe(
      true,
    );
  });

  it("reports a failed request and can start over", async () => {
    const { registry } = editor();
    const session = new AgentSession({ registry, system: "s" });

    await session.send(
      {
        id: "x",
        complete: () => Promise.reject(new Error("offline")),
        listModels: () => Promise.resolve([]),
      },
      "hi",
    );

    expect(session.getSnapshot().status).toBe("error");
    expect(session.getSnapshot().error).toBe("offline");
    session.reset();
    expect(session.getSnapshot().messages).toEqual([]);
  });
});
