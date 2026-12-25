// @vitest-environment jsdom
import { createMemoryHistory } from "@tanstack/react-router";
import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

async function freshModules() {
  vi.resetModules();
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: false })),
  );

  const { useIntro } = await import("./use-intro");
  const { trackNavigation } = await import("@shared/lib/last-navigation");

  return { useIntro, trackNavigation };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("useIntro", () => {
  it("plays on first load and stops after finish", async () => {
    const { useIntro } = await freshModules();
    const { result } = renderHook(() => useIntro());

    expect(result.current.kind).toBe("full");

    act(() => {
      result.current.finish();
    });

    expect(result.current.kind).toBe("none");
  });

  it("replays from the editor and stays brief on the way back", async () => {
    const { useIntro, trackNavigation } = await freshModules();
    const history = createMemoryHistory({ initialEntries: ["/"] });

    trackNavigation(history);

    for (let visit = 0; visit < 2; visit += 1) {
      history.push("/about");
      expect(renderHook(() => useIntro()).result.current.kind).toBe("full");
      history.push("/");
    }

    history.back();
    await vi.waitFor(() => {
      expect(history.location.pathname).toBe("/about");
    });

    expect(renderHook(() => useIntro()).result.current.kind).toBe("brief");
  });
});
