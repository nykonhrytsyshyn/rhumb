// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

function setupEnv({
  pathname = "/about/",
  hash = "",
  navigationPathname = "/about/",
  reducedMotion = false,
} = {}) {
  window.history.replaceState(null, "", `${pathname}${hash}`);

  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: reducedMotion })),
  );
  vi.spyOn(performance, "getEntriesByType").mockReturnValue([
    { name: `https://rhumb.nykon.me${navigationPathname}` } as PerformanceEntry,
  ]);
}

async function freshUseIntro() {
  vi.resetModules();

  return (await import("./use-intro")).useIntro;
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  window.history.replaceState(null, "", "/");
});

describe("useIntro", () => {
  it("plays on first load of the landing page, including with a section hash", async () => {
    setupEnv({ hash: "#standards" });
    const useIntro = await freshUseIntro();

    const { result } = renderHook(() => useIntro());

    expect(result.current.playing).toBe(true);
  });

  it("stops after finish and does not replay on remount", async () => {
    setupEnv();
    const useIntro = await freshUseIntro();

    const first = renderHook(() => useIntro());

    act(() => {
      first.result.current.finish();
    });

    expect(first.result.current.playing).toBe(false);

    const second = renderHook(() => useIntro());

    expect(second.result.current.playing).toBe(false);
  });

  it("stays off when reduced motion is preferred or after client-side navigation", async () => {
    setupEnv({ reducedMotion: true });
    let useIntro = await freshUseIntro();

    expect(renderHook(() => useIntro()).result.current.playing).toBe(false);

    setupEnv({ pathname: "/about/", navigationPathname: "/" });
    useIntro = await freshUseIntro();

    expect(renderHook(() => useIntro()).result.current.playing).toBe(false);
  });
});
