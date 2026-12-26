import { describe, expect, it, vi } from "vitest";

import type { FetchLike, ProviderRequest } from "../../model/run-agent";
import { AnthropicProvider } from "./anthropic-provider";
import { OpenAiProvider } from "./openai-provider";

const REQUEST: ProviderRequest = {
  system: "be brief",
  messages: [
    { role: "user", text: "draw" },
    {
      role: "assistant",
      text: "",
      toolCalls: [{ id: "c1", name: "diagram_get", input: {} }],
    },
    {
      role: "tool",
      results: [
        { callId: "c1", name: "diagram_get", content: "{}", isError: false },
      ],
    },
  ],
  tools: [
    {
      name: "diagram_get",
      description: "Reads",
      inputSchema: { type: "object" },
    },
  ],
};

function answering(body: unknown, status = 200): FetchLike {
  return vi.fn(() =>
    Promise.resolve(new Response(JSON.stringify(body), { status })),
  );
}

function sent(fetcher: FetchLike): {
  url: string;
  init: RequestInit;
  body: Record<string, unknown>;
} {
  const [url, init] = (fetcher as ReturnType<typeof vi.fn>).mock.calls[0] as [
    string,
    RequestInit,
  ];

  return {
    url,
    init,
    body: JSON.parse(init.body as string) as Record<string, unknown>,
  };
}

describe("AnthropicProvider", () => {
  const config = {
    apiKey: "k",
    model: "m",
    baseUrl: "https://api.anthropic.com",
  };

  it("sends the conversation with the browser-access header and reads tool calls", async () => {
    const fetcher = answering({
      content: [
        { type: "text", text: "ok" },
        { type: "tool_use", id: "t1", name: "diagram_get", input: { a: 1 } },
      ],
      stop_reason: "tool_use",
      usage: { input_tokens: 5, output_tokens: 7 },
    });
    const response = await new AnthropicProvider(config, fetcher).complete(
      REQUEST,
    );
    const { url, init, body } = sent(fetcher);

    expect(url).toBe("https://api.anthropic.com/v1/messages");
    expect(init.headers).toMatchObject({
      "x-api-key": "k",
      "anthropic-dangerous-direct-browser-access": "true",
    });
    expect(body.system).toBe("be brief");
    expect(body.messages).toEqual([
      { role: "user", content: "draw" },
      {
        role: "assistant",
        content: [
          { type: "tool_use", id: "c1", name: "diagram_get", input: {} },
        ],
      },
      {
        role: "user",
        content: [
          {
            type: "tool_result",
            tool_use_id: "c1",
            content: "{}",
            is_error: false,
          },
        ],
      },
    ]);
    expect(response).toEqual({
      text: "ok",
      toolCalls: [{ id: "t1", name: "diagram_get", input: { a: 1 } }],
      stop: "tools",
      usage: { inputTokens: 5, outputTokens: 7 },
    });
  });

  it("explains a failure with the service's own message", async () => {
    const provider = new AnthropicProvider(
      config,
      answering({ error: { message: "bad key" } }, 401),
    );

    await expect(provider.complete(REQUEST)).rejects.toMatchObject({
      message: "bad key",
      status: 401,
    });
  });

  it("lists models", async () => {
    const provider = new AnthropicProvider(
      config,
      answering({ data: [{ id: "a" }, { id: "b" }] }),
    );

    expect(await provider.listModels()).toEqual(["a", "b"]);
  });
});

describe("OpenAiProvider", () => {
  const config = {
    apiKey: "k",
    model: "m",
    baseUrl: "http://localhost:11434/v1",
  };

  it("speaks chat completions and reads tool calls", async () => {
    const fetcher = answering({
      choices: [
        {
          message: {
            content: null,
            tool_calls: [
              {
                id: "t1",
                type: "function",
                function: { name: "diagram_get", arguments: '{"a":1}' },
              },
            ],
          },
          finish_reason: "tool_calls",
        },
      ],
    });
    const response = await new OpenAiProvider(
      config,
      "ollama",
      fetcher,
    ).complete(REQUEST);
    const { url, init, body } = sent(fetcher);

    expect(url).toBe("http://localhost:11434/v1/chat/completions");
    expect(init.headers).toMatchObject({ authorization: "Bearer k" });
    expect(body.messages).toEqual([
      { role: "system", content: "be brief" },
      { role: "user", content: "draw" },
      {
        role: "assistant",
        content: null,
        tool_calls: [
          {
            id: "c1",
            type: "function",
            function: { name: "diagram_get", arguments: "{}" },
          },
        ],
      },
      { role: "tool", tool_call_id: "c1", content: "{}" },
    ]);
    expect(response.toolCalls).toEqual([
      { id: "t1", name: "diagram_get", input: { a: 1 } },
    ]);
    expect(response.stop).toBe("tools");
  });

  it("sends no key header for a local server and keeps unreadable arguments for validation", async () => {
    const fetcher = answering({
      choices: [
        {
          message: {
            content: "",
            tool_calls: [
              { id: "t", function: { name: "x", arguments: "{oops" } },
            ],
          },
          finish_reason: "stop",
        },
      ],
    });
    const response = await new OpenAiProvider(
      { ...config, apiKey: "" },
      "ollama",
      fetcher,
    ).complete(REQUEST);

    expect(sent(fetcher).init.headers).not.toHaveProperty("authorization");
    expect(response.toolCalls[0]?.input).toBe("{oops");
  });
});
