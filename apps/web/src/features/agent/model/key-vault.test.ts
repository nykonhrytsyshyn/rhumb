import { describe, expect, it } from "vitest";

import { KeyVault } from "./key-vault";

function storage(): Pick<Storage, "getItem" | "setItem" | "removeItem"> {
  const data = new Map<string, string>();

  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
    removeItem: (key) => {
      data.delete(key);
    },
  };
}

describe("KeyVault", () => {
  it("keeps a key for the tab unless asked to remember it", () => {
    const session = storage();
    const persistent = storage();
    const vault = new KeyVault(session, persistent);

    vault.set("anthropic", "k1", false);

    expect(vault.get("anthropic")).toBe("k1");
    expect(persistent.getItem("rhumb:agent:key:anthropic")).toBeNull();
    expect(vault.remembered("anthropic")).toBe(false);
  });

  it("moves a key between the stores and clears it", () => {
    const vault = new KeyVault(storage(), storage());

    vault.set("openai", "k1", true);
    expect(vault.remembered("openai")).toBe(true);
    vault.set("openai", "k2", false);
    expect(vault.get("openai")).toBe("k2");
    expect(vault.remembered("openai")).toBe(false);
    vault.clear("openai");
    expect(vault.get("openai")).toBeNull();
  });

  it("survives storage that throws", () => {
    const broken = {
      getItem: () => {
        throw new Error("denied");
      },
      setItem: () => {
        throw new Error("denied");
      },
      removeItem: () => {
        throw new Error("denied");
      },
    };
    const vault = new KeyVault(broken, broken);

    vault.set("a", "k", false);
    expect(vault.get("a")).toBeNull();
  });
});
