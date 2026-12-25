import type { StandardProfile } from "@rhumb/profiles";

import { type AgentAction, defineAction } from "@shared/agent";
import { getErrorMessage } from "@shared/lib/get-error-message";

import type { FormState } from "../../lib/profile-form";
import { commit } from "../commit";
import type { EditorBridge } from "../editor-bridge";

function flatten(state: FormState, prefix = ""): Record<string, string> {
  return Object.entries(state).reduce<Record<string, string>>(
    (fields, [key, value]) => ({
      ...fields,
      ...(typeof value === "string"
        ? { [`${prefix}${key}`]: value }
        : flatten(value, `${prefix}${key}.`)),
    }),
    {},
  );
}

function summary(profile: StandardProfile, bridge: EditorBridge): unknown {
  const { editor } = bridge.current;

  return {
    id: profile.id,
    title: profile.title,
    builtIn: editor.builtIn.some((item) => item.id === profile.id),
    selected: editor.selected.id === profile.id,
  };
}

function find(bridge: EditorBridge, id: string): StandardProfile {
  const profile = bridge.current.editor.profiles.find((item) => item.id === id);

  if (profile === undefined) {
    throw new Error(`There is no standard with id "${id}". Use profile_list.`);
  }

  return profile;
}

export function profileActions(bridge: EditorBridge): readonly AgentAction[] {
  return [
    defineAction({
      name: "profile_list",
      description:
        "Lists the standards (profiles) the editor can draw with: the built-in ones and the person's own.",
      risk: "read",
      input: { type: "object" },
      run: () =>
        bridge.current.editor.profiles.map((profile) =>
          summary(profile, bridge),
        ),
    }),

    defineAction<{ id?: string }, unknown>({
      name: "profile_get",
      description:
        "Returns a standard as JSON. For the selected one it also returns `fields`, the editable values by dotted path (for example line.width), whether it is editable (only custom standards are) and any problems with the current values.",
      risk: "read",
      input: { type: "object", properties: { id: { type: "string" } } },
      run: ({ id }) => {
        const { editor } = bridge.current;
        const profile = id === undefined ? editor.active : find(bridge, id);

        if (profile.id !== editor.selected.id) {
          return { profile };
        }

        return {
          profile,
          editable: editor.editable,
          dirty: editor.dirty,
          fields: flatten(editor.values),
          problems: [...editor.parsed.errors.entries()].map(([path, key]) => ({
            path,
            message: key,
          })),
        };
      },
    }),

    defineAction<{ id: string }, unknown>({
      name: "profile_select",
      description: "Selects the standard the diagram is drawn with.",
      risk: "write",
      input: {
        type: "object",
        required: ["id"],
        properties: { id: { type: "string" } },
      },
      run: ({ id }) => {
        find(bridge, id);

        const page = commit(bridge, (current) => {
          current.selectProfile(id);
        });

        return summary(page.editor.selected, bridge);
      },
    }),

    defineAction<{ title: string; baseId?: string }, unknown>({
      name: "profile_create",
      description:
        "Creates a custom standard as a copy of another one (the selected one by default), switches to it and returns it. Built-in standards cannot be changed, so create a copy to tune values.",
      risk: "write",
      input: {
        type: "object",
        required: ["title"],
        properties: {
          title: { type: "string", minLength: 1, maxLength: 80 },
          baseId: { type: "string" },
        },
      },
      run: ({ title, baseId }) => {
        const issue = bridge.current.editor.titleIssue(title);

        if (issue !== undefined) {
          throw new Error(`The title is not allowed: ${issue}`);
        }

        let created: StandardProfile | undefined;

        commit(bridge, (current) => {
          const base = baseId ?? current.editor.selected.id;

          find(bridge, base);
          created = current.editor.create(title, base);
        });

        if (created === undefined) {
          throw new Error("The standard was not created");
        }

        return summary(created, bridge);
      },
    }),

    defineAction<{ changes: { path: string; value: string }[] }, unknown>({
      name: "profile_update",
      description:
        "Changes values of the selected custom standard and saves it. `changes` is a list of {path, value}; paths come from profile_get `fields`, values are strings. Nothing is saved if a value is invalid; the problems are returned.",
      risk: "write",
      input: {
        type: "object",
        required: ["changes"],
        properties: {
          changes: {
            type: "array",
            maxItems: 60,
            items: {
              type: "object",
              required: ["path", "value"],
              properties: {
                path: { type: "string", minLength: 1 },
                value: { type: "string" },
              },
            },
          },
        },
      },
      run: ({ changes }) => {
        if (!bridge.current.editor.editable) {
          throw new Error(
            "The selected standard is built in and cannot be changed. Create a custom one with profile_create first.",
          );
        }

        const known = flatten(bridge.current.editor.values);
        const unknown = changes.filter(({ path }) => !(path in known));

        if (unknown.length > 0) {
          throw new Error(
            `Unknown field paths: ${unknown.map(({ path }) => path).join(", ")}. Use the paths from profile_get.`,
          );
        }

        const page = commit(bridge, (current) => {
          for (const { path, value } of changes) {
            current.editor.update(path, value);
          }
        });

        if (page.editor.parsed.profile === undefined) {
          const problems = [...page.editor.parsed.errors.entries()].map(
            ([path, key]) => `${path}: ${key}`,
          );

          commit(bridge, (current) => {
            current.editor.reset();
          });

          return { saved: false, problems };
        }

        const saved = page.editor.save();

        return { saved, fields: flatten(page.editor.values) };
      },
    }),

    defineAction<{ title: string }, unknown>({
      name: "profile_rename",
      description: "Renames the selected custom standard.",
      risk: "write",
      input: {
        type: "object",
        required: ["title"],
        properties: { title: { type: "string", minLength: 1, maxLength: 80 } },
      },
      run: ({ title }) => {
        const { editor } = bridge.current;

        if (!editor.editable) {
          throw new Error("Only custom standards can be renamed");
        }

        const issue = editor.titleIssue(title, editor.selected.id);

        if (issue !== undefined) {
          throw new Error(`The title is not allowed: ${issue}`);
        }

        try {
          commit(bridge, (current) => {
            current.editor.rename(title);
          });
        } catch (error) {
          throw new Error(getErrorMessage(error), { cause: error });
        }

        return summary(bridge.current.editor.selected, bridge);
      },
    }),

    defineAction<{ id: string; replacementId: string }, unknown>({
      name: "profile_delete",
      description:
        "Deletes a custom standard for good. Saved diagrams that use it move to `replacementId`.",
      risk: "destructive",
      input: {
        type: "object",
        required: ["id", "replacementId"],
        properties: {
          id: { type: "string" },
          replacementId: { type: "string" },
        },
      },
      run: async ({ id, replacementId }) => {
        const { editor } = bridge.current;

        if (!editor.custom.some((profile) => profile.id === id)) {
          throw new Error("Only custom standards can be deleted");
        }

        find(bridge, replacementId);

        return {
          deleted: await bridge.current.removeProfile(id, replacementId),
        };
      },
    }),
  ];
}
