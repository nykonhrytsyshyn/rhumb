import { describe, expect, it } from "vitest";

import { ActionRegistry, defineAction } from "@shared/agent";

import type {
  LlmProvider,
  ProviderRequest,
  ProviderResponse,
} from "./messages";
import { runAgent } from "./run-agent";

function scripted(
  responses: readonly ProviderResponse[],
): LlmProvider & { readonly requests: ProviderRequest[] } {
  const requests: ProviderRequest[] = [];
  let index = 0;

  return {
    id: "fake",
    requests,
    complete: (request) => {
      requests.push({ ...request, messages: [...request.messages] });

      const response = responses[index];

      index += 1;

      return response === undefined
        ? Promise.reject(new Error("The script ran out"))
        : Promise.resolve(response);
    },
    listModels: () => Promise.resolve([]),
  };
}

function registry(): ActionRegistry {
  const actions = new ActionRegistry();

  actions.register(
    defineAction({
      name: "get_number",
      description: "Returns 42",
      risk: "read",
      input: { type: "object" },
      run: () => 42,
    }),
    defineAction({
      name: "fail",
      description: "Always fails",
      risk: "read",
      input: { type: "object" },
      run: () => {
        throw new Error("nope");
      },
    }),
  );

  return actions;
}

const END = { stop: "end", toolCalls: [] } as const;

describe("runAgent", () => {
  it("answers without tools", async () => {
    const provider = scripted([{ ...END, text: "Hello" }]);
    const run = await runAgent({
      provider,
      registry: registry(),
      system: "s",
      history: [],
      userText: "hi",
    });

    expect(run.text).toBe("Hello");
    expect(run.stop).toBe("end");
    expect(run.messages.map((message) => message.role)).toEqual([
      "user",
      "assistant",
    ]);
  });

  it("runs a tool and gives its result back", async () => {
    const provider = scripted([
      {
        text: "",
        stop: "tools",
        toolCalls: [{ id: "1", name: "get_number", input: {} }],
      },
      { ...END, text: "It is 42" },
    ]);
    const run = await runAgent({
      provider,
      registry: registry(),
      system: "s",
      history: [],
      userText: "?",
    });

    expect(run.text).toBe("It is 42");
    expect(run.steps).toBe(2);
    expect(provider.requests[1]?.messages.at(-1)).toEqual({
      role: "tool",
      results: [
        { callId: "1", name: "get_number", content: "42", isError: false },
      ],
    });
  });

  it("returns a failure to the assistant so it can correct itself", async () => {
    const provider = scripted([
      {
        text: "",
        stop: "tools",
        toolCalls: [{ id: "1", name: "fail", input: {} }],
      },
      { ...END, text: "Sorry" },
    ]);

    await runAgent({
      provider,
      registry: registry(),
      system: "s",
      history: [],
      userText: "?",
    });

    expect(provider.requests[1]?.messages.at(-1)).toEqual({
      role: "tool",
      results: [
        {
          callId: "1",
          name: "fail",
          content: '{"error":"nope"}',
          isError: true,
        },
      ],
    });
  });

  it("stops after the step limit", async () => {
    const call = {
      text: "",
      stop: "tools",
      toolCalls: [{ id: "1", name: "get_number", input: {} }],
    } as const;
    const provider = scripted([call, call, call]);
    const run = await runAgent({
      provider,
      registry: registry(),
      system: "s",
      history: [],
      userText: "?",
      maxSteps: 2,
    });

    expect(run.stop).toBe("max-steps");
    expect(run.steps).toBe(2);
  });

  it("answers every call of an aborted turn so the history stays valid", async () => {
    const controller = new AbortController();
    const provider = scripted([
      {
        text: "",
        stop: "tools",
        toolCalls: [
          { id: "1", name: "get_number", input: {} },
          { id: "2", name: "get_number", input: {} },
        ],
      },
    ]);
    const actions = registry();

    actions.register(
      defineAction({
        name: "stop_now",
        description: "Aborts",
        risk: "read",
        input: { type: "object" },
        run: () => {
          controller.abort();
        },
      }),
    );

    const run = await runAgent({
      provider: scripted([
        {
          text: "",
          stop: "tools",
          toolCalls: [
            { id: "1", name: "stop_now", input: {} },
            { id: "2", name: "get_number", input: {} },
          ],
        },
      ]),
      registry: actions,
      system: "s",
      history: [],
      userText: "?",
      signal: controller.signal,
    });
    const last = run.messages.at(-1);

    expect(run.stop).toBe("aborted");
    expect(
      last?.role === "tool" ? last.results.map((result) => result.callId) : [],
    ).toEqual(["1", "2"]);
    expect(provider.requests).toHaveLength(0);
  });

  it("cuts a very long tool result", async () => {
    const actions = new ActionRegistry();

    actions.register(
      defineAction({
        name: "big",
        description: "Big",
        risk: "read",
        input: { type: "object" },
        run: () => "x".repeat(50_000),
      }),
    );

    const provider = scripted([
      {
        text: "",
        stop: "tools",
        toolCalls: [{ id: "1", name: "big", input: {} }],
      },
      { ...END, text: "ok" },
    ]);

    await runAgent({
      provider,
      registry: actions,
      system: "s",
      history: [],
      userText: "?",
    });

    const last = provider.requests[1]?.messages.at(-1);

    expect(
      last?.role === "tool" ? last.results[0]?.content.length : 0,
    ).toBeLessThan(13_000);
  });
});
