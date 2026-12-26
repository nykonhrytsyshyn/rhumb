type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

const PREFIX = "rhumb:agent:key:";

function attempt<T>(action: () => T, fallback: T): T {
  try {
    return action();
  } catch {
    return fallback;
  }
}

/**
 * Keeps an API key on the device and nowhere else. By default it lives in
 * sessionStorage and goes with the tab; with `remember` it is kept in
 * localStorage, readable by any script on this site.
 */
export class KeyVault {
  private readonly session: StorageLike;
  private readonly persistent: StorageLike;

  public constructor(session: StorageLike, persistent: StorageLike) {
    this.session = session;
    this.persistent = persistent;
  }

  public get(providerId: string): string | null {
    return (
      attempt(() => this.session.getItem(`${PREFIX}${providerId}`), null) ??
      attempt(() => this.persistent.getItem(`${PREFIX}${providerId}`), null)
    );
  }

  public remembered(providerId: string): boolean {
    return (
      attempt(() => this.persistent.getItem(`${PREFIX}${providerId}`), null) !==
      null
    );
  }

  public set(providerId: string, key: string, remember: boolean): void {
    this.clear(providerId);
    attempt(() => {
      (remember ? this.persistent : this.session).setItem(
        `${PREFIX}${providerId}`,
        key,
      );
    }, undefined);
  }

  public clear(providerId: string): void {
    attempt(() => {
      this.session.removeItem(`${PREFIX}${providerId}`);
      this.persistent.removeItem(`${PREFIX}${providerId}`);
    }, undefined);
  }
}

let shared: KeyVault | undefined;

export function keyVault(): KeyVault {
  shared ??= new KeyVault(window.sessionStorage, window.localStorage);

  return shared;
}
