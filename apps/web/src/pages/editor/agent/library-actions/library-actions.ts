import { type AgentAction, defineAction } from "@shared/agent";

import type { SavedDiagram } from "../../model/diagram";
import { commit } from "../commit";
import type { EditorBridge } from "../editor-bridge";

function items(bridge: EditorBridge): readonly SavedDiagram[] {
  const loaded = bridge.current.library.items;

  if (loaded === undefined) {
    throw new Error("The library is still loading; try again in a moment");
  }

  return loaded;
}

function find(bridge: EditorBridge, id: string): SavedDiagram {
  const found = items(bridge).find((item) => item.id === id);

  if (found === undefined) {
    throw new Error(
      `There is no saved diagram with id "${id}". Use library_list.`,
    );
  }

  return found;
}

function card(diagram: SavedDiagram): unknown {
  return {
    id: diagram.id,
    name: diagram.name,
    profileId: diagram.profileId,
    updatedAt: new Date(diagram.updatedAt).toISOString(),
    lines: diagram.source === "" ? 0 : diagram.source.split("\n").length,
  };
}

const ID = {
  type: "object",
  required: ["id"],
  properties: { id: { type: "string" } },
} as const;

export function libraryActions(bridge: EditorBridge): readonly AgentAction[] {
  return [
    defineAction({
      name: "library_list",
      description:
        "Lists the diagrams saved in the person's browser, newest first.",
      risk: "read",
      input: { type: "object" },
      run: () =>
        [...items(bridge)].sort((a, b) => b.updatedAt - a.updatedAt).map(card),
    }),

    defineAction<{ id: string }, unknown>({
      name: "library_read",
      description: "Returns the text of a saved diagram without opening it.",
      risk: "read",
      input: ID,
      run: ({ id }) => {
        const diagram = find(bridge, id);

        return { ...(card(diagram) as object), source: diagram.source };
      },
    }),

    defineAction<{ id: string }, unknown>({
      name: "library_open",
      description:
        "Opens a saved diagram in the editor, replacing the text and standard that are there now.",
      risk: "write",
      input: ID,
      run: ({ id }) => {
        const diagram = find(bridge, id);

        commit(bridge, (page) => {
          page.openDiagram(diagram);
          page.setCurrentDiagramId(diagram.id);
        });

        return card(diagram);
      },
    }),

    defineAction<{ name?: string; asNew?: boolean }, unknown>({
      name: "library_save",
      description:
        "Saves the diagram now in the editor. It updates the saved diagram that is open, or creates a new one when none is open or `asNew` is true (then `name` is used).",
      risk: "write",
      input: {
        type: "object",
        properties: {
          name: { type: "string", minLength: 1, maxLength: 120 },
          asNew: { type: "boolean" },
        },
      },
      run: async ({ name, asNew }) => {
        const page = bridge.current;
        const { source } = page;
        const profileId = page.editor.selected.id;
        const currentId = page.currentDiagramId;
        const saved =
          currentId !== null && asNew !== true
            ? await page.library.update(currentId, { source, profileId })
            : await page.library.create({
                name: name ?? "Untitled",
                source,
                profileId,
              });

        if (saved === undefined) {
          throw new Error(page.library.error ?? "The diagram was not saved");
        }

        commit(bridge, (current) => {
          current.setCurrentDiagramId(saved.id);
        });

        return card(saved);
      },
    }),

    defineAction<{ id: string; name: string }, unknown>({
      name: "library_duplicate",
      description: "Copies a saved diagram under a new name.",
      risk: "write",
      input: {
        type: "object",
        required: ["id", "name"],
        properties: {
          id: { type: "string" },
          name: { type: "string", minLength: 1, maxLength: 120 },
        },
      },
      run: async ({ id, name }) => {
        find(bridge, id);

        const copy = await bridge.current.library.duplicate(id, name);

        if (copy === undefined) {
          throw new Error("The diagram was not duplicated");
        }

        return card(copy);
      },
    }),

    defineAction<{ id: string }, unknown>({
      name: "library_delete",
      description: "Deletes a saved diagram for good.",
      risk: "destructive",
      input: ID,
      run: async ({ id }) => {
        find(bridge, id);

        const removed = await bridge.current.library.remove(id);

        if (removed && bridge.current.currentDiagramId === id) {
          commit(bridge, (page) => {
            page.setCurrentDiagramId(null);
          });
        }

        return { deleted: removed };
      },
    }),
  ];
}
