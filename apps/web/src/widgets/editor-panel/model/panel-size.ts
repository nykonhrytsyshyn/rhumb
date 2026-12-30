export interface PanelSize {
  readonly desktop: number | null;
  readonly mobile: number | null;
}

export const MOBILE_LIMITS = { min: 40, max: 85 } as const;
export const MOBILE_DEFAULT = 72;

const DEFAULT_CAP = 36;
const PANEL_MIN = 20;
const CANVAS_MIN = 24;
const DEFAULT_SHARE = 100 / 3;
const MAX_SHARE = 60;

const DEFAULT_WIDTH = `min(33.333vw, ${String(DEFAULT_CAP)}rem)`;

export function panelWidth(percent: number | null): string {
  if (percent === null) {
    return DEFAULT_WIDTH;
  }

  const min = `min(33.333vw, ${String(PANEL_MIN)}rem)`;
  const max = `max(${DEFAULT_WIDTH}, min(${String(MAX_SHARE)}vw, 100vw - ${String(CANVAS_MIN)}rem))`;

  return `clamp(${min}, ${String(percent)}vw, ${max})`;
}

export function desktopLimits(
  viewport: number,
  rem: number,
): { readonly min: number; readonly max: number; readonly initial: number } {
  const share = (size: number): number => ((size * rem) / viewport) * 100;
  const initial = Math.min(DEFAULT_SHARE, share(DEFAULT_CAP));

  return {
    min: Math.min(DEFAULT_SHARE, share(PANEL_MIN)),
    max: Math.max(initial, Math.min(MAX_SHARE, 100 - share(CANVAS_MIN))),
    initial,
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function parsePanelSize(stored: string): PanelSize {
  let data: Partial<Record<keyof PanelSize, unknown>> = {};

  try {
    data = (JSON.parse(stored) ?? {}) as typeof data;
  } catch {
    // Nothing saved yet, or a damaged value: the built-in size applies
  }

  const read = (axis: keyof PanelSize): number | null => {
    const value = data[axis];

    if (typeof value !== "number") {
      return null;
    }

    return axis === "mobile"
      ? clamp(value, MOBILE_LIMITS.min, MOBILE_LIMITS.max)
      : clamp(value, 0, 100);
  };

  return { desktop: read("desktop"), mobile: read("mobile") };
}
