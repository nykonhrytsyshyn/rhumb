import { notify } from "@shared/ui/toast";

import type { DiagramLibrary } from "../diagram";

type Message = "saved" | "updated" | "duplicated" | "deleted" | "deletedMany";

function report(done: boolean, message: Message, count?: number): void {
  if (done) {
    notify("success", `common.toast.${message}`, {
      ...(count === undefined ? {} : { params: { count } }),
    });
  } else {
    notify("error", "common.toast.libraryFailed");
  }
}

/** The library, saying what happened after each change. */
export function useLibraryToasts(library: DiagramLibrary): DiagramLibrary {
  return {
    ...library,
    create: async (input) => {
      const diagram = await library.create(input);
      report(diagram !== undefined, "saved");

      return diagram;
    },
    update: async (id, patch) => {
      const diagram = await library.update(id, patch);
      report(diagram !== undefined, "updated");

      return diagram;
    },
    duplicate: async (id, name) => {
      const diagram = await library.duplicate(id, name);
      report(diagram !== undefined, "duplicated");

      return diagram;
    },
    remove: async (id) => {
      const removed = await library.remove(id);
      report(removed, "deleted");

      return removed;
    },
    removeMany: async (ids) => {
      const removed = await library.removeMany(ids);
      report(removed.length === ids.length, "deletedMany", removed.length);

      return removed;
    },
  };
}
