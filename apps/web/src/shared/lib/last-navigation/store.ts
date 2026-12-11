export interface Navigation {
  readonly from: string;
  readonly action: "PUSH" | "REPLACE" | "FORWARD" | "BACK" | "GO";
}

export const navigationStore: { last: Navigation | null } = { last: null };
