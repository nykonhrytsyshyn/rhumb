function parts(version: string): readonly number[] {
  return version.replace(/^v/, "").split(".").map(Number);
}

/** Compares calendar versions such as `v26.12.8`; anything odd is not newer. */
export function isNewer(candidate: string, current: string): boolean {
  const next = parts(candidate);
  const now = parts(current);

  if (next.length !== now.length || next.some(Number.isNaN)) {
    return false;
  }

  const differs = next.findIndex((part, index) => part !== now[index]);

  return differs !== -1 && (next[differs] ?? 0) > (now[differs] ?? 0);
}
