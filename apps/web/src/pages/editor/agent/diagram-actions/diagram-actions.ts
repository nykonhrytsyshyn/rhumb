import { type AgentAction, defineAction } from "@shared/agent";

import { renderDiagram } from "../../api/render-diagram";
import { rhumb } from "../../api/rhumb";
import { commit } from "../commit";
import type { EditorBridge } from "../editor-bridge";

const MAX_SOURCE = 100_000;

function lineCount(source: string): number {
  return source === "" ? 0 : source.split("\n").length;
}

export function diagramActions(bridge: EditorBridge): readonly AgentAction[] {
  return [
    defineAction({
      name: "diagram_get",
      description:
        "Returns the diagram text now in the editor, the standard it is drawn with, the saved diagram it came from (if any) and whether it draws without an error.",
      risk: "read",
      input: { type: "object" },
      run: () => {
        const page = bridge.current;

        return {
          source: page.source,
          lines: lineCount(page.source),
          profileId: page.editor.active.id,
          diagramId: page.currentDiagramId,
          diagramName: page.currentDiagramName ?? null,
          check: rhumb.check(page.source),
        };
      },
    }),

    defineAction<{ source?: string }, unknown>({
      name: "diagram_check",
      description:
        "Checks diagram text against Rhumb's syntax without changing the editor. Without `source` it checks the text now in the editor. On failure it returns the line and the message to fix.",
      risk: "read",
      input: {
        type: "object",
        properties: {
          source: { type: "string", maxLength: MAX_SOURCE },
        },
      },
      run: ({ source }) => rhumb.check(source ?? bridge.current.source),
    }),

    defineAction<{ source: string }, unknown>({
      name: "diagram_set_source",
      description:
        "Replaces the whole diagram text in the editor and returns the result of checking it. Use diagram_edit for a small change.",
      risk: "write",
      input: {
        type: "object",
        required: ["source"],
        properties: {
          source: { type: "string", maxLength: MAX_SOURCE },
        },
      },
      run: ({ source }) => {
        const page = commit(bridge, (current) => {
          current.selectSample(source);
        });

        return {
          lines: lineCount(page.source),
          check: rhumb.check(page.source),
        };
      },
    }),

    defineAction<{ find: string; replace: string; all?: boolean }, unknown>({
      name: "diagram_edit",
      description:
        "Replaces text inside the diagram. `find` must match exactly (whitespace included) and be unique unless `all` is true. Returns the result of checking the new text.",
      risk: "write",
      input: {
        type: "object",
        required: ["find", "replace"],
        properties: {
          find: { type: "string", minLength: 1, maxLength: MAX_SOURCE },
          replace: { type: "string", maxLength: MAX_SOURCE },
          all: { type: "boolean" },
        },
      },
      run: ({ find, replace, all }) => {
        const { source } = bridge.current;
        const count = source.split(find).length - 1;

        if (count === 0) {
          throw new Error("`find` was not found in the diagram");
        }

        if (count > 1 && all !== true) {
          throw new Error(
            `\`find\` appears ${String(count)} times; make it unique or set all to true`,
          );
        }

        const next = source.split(find).join(replace);
        const page = commit(bridge, (current) => {
          current.selectSample(next);
        });

        return {
          replaced: all === true ? count : 1,
          lines: lineCount(page.source),
          check: rhumb.check(page.source),
        };
      },
    }),

    defineAction<{ includeSvg?: boolean }, unknown>({
      name: "diagram_render",
      description:
        "Draws the diagram in the editor with the selected standard and returns its size. Set includeSvg to get the SVG markup too (large).",
      risk: "read",
      input: {
        type: "object",
        properties: { includeSvg: { type: "boolean" } },
      },
      run: async ({ includeSvg }) => {
        const page = bridge.current;
        const drawn = await renderDiagram(page.source, page.editor.active);

        return {
          width: drawn.size.width,
          height: drawn.size.height,
          ...(includeSvg === true ? { svg: drawn.svg } : {}),
        };
      },
    }),
  ];
}
