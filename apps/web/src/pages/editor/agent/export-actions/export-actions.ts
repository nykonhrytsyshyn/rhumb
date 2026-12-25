import {
  EXPORT_FORMATS,
  EXPORT_PRESET_IDS,
  EXPORT_SCALES,
  type ExportPresetId,
  type ExportSettings,
  PADDING_RANGE,
  QUALITY_RANGE,
  RADIUS_RANGE,
  parseExportSettings,
} from "@rhumb/export";

import { type AgentAction, defineAction } from "@shared/agent";

import {
  copySvg,
  defaultExportName,
  exportImage,
} from "../../lib/export-diagram";
import { commit } from "../commit";
import type { EditorBridge } from "../editor-bridge";

const COLOR = { type: "string", maxLength: 9 } as const;

export function exportActions(bridge: EditorBridge): readonly AgentAction[] {
  return [
    defineAction({
      name: "export_get_settings",
      description:
        "Returns the export settings: format, pixel density, quality, colours, padding, radius and file name.",
      risk: "read",
      input: { type: "object" },
      run: () => bridge.current.exportSettings.settings,
    }),

    defineAction<Partial<ExportSettings>, unknown>({
      name: "export_set_settings",
      description:
        "Changes some export settings; fields left out stay as they are. Colours are hex like #1e3a8a. Returns the settings after the change.",
      risk: "write",
      input: {
        type: "object",
        properties: {
          format: { type: "string", enum: EXPORT_FORMATS },
          scale: { type: "integer", minimum: EXPORT_SCALES[0], maximum: 4 },
          quality: {
            type: "integer",
            minimum: QUALITY_RANGE.min,
            maximum: QUALITY_RANGE.max,
          },
          ink: COLOR,
          fill: COLOR,
          hollow: { type: "boolean" },
          background: COLOR,
          transparent: { type: "boolean" },
          padding: {
            type: "integer",
            minimum: PADDING_RANGE.min,
            maximum: PADDING_RANGE.max,
          },
          radius: {
            type: "integer",
            minimum: RADIUS_RANGE.min,
            maximum: RADIUS_RANGE.max,
          },
          fileName: { type: "string", maxLength: 80 },
        },
      },
      run: (patch) => {
        const next = parseExportSettings(
          JSON.stringify({
            ...bridge.current.exportSettings.settings,
            ...patch,
          }),
        );

        return commit(bridge, (page) => {
          page.exportSettings.change(next);
        }).exportSettings.settings;
      },
    }),

    defineAction<{ preset: ExportPresetId }, unknown>({
      name: "export_apply_preset",
      description:
        "Applies a colour preset: print, paper, dark, blueprint or clear. Only colours change.",
      risk: "write",
      input: {
        type: "object",
        required: ["preset"],
        properties: { preset: { type: "string", enum: EXPORT_PRESET_IDS } },
      },
      run: ({ preset }) => {
        return commit(bridge, (page) => {
          page.exportSettings.applyPreset(preset);
        }).exportSettings.settings;
      },
    }),

    defineAction<{ action: "download" | "copy-svg" }, unknown>({
      name: "export_run",
      description:
        "Exports the diagram with the current settings and standard: `download` saves a file through the browser, `copy-svg` puts the SVG code on the clipboard (the browser may require the page to be focused).",
      risk: "write",
      input: {
        type: "object",
        required: ["action"],
        properties: {
          action: { type: "string", enum: ["download", "copy-svg"] },
        },
      },
      run: async ({ action }) => {
        const page = bridge.current;
        const { source, exportSettings } = page;
        const profile = page.editor.active;

        if (action === "download") {
          await exportImage(
            source,
            profile,
            exportSettings.settings,
            defaultExportName(page.currentDiagramName),
          );
        } else {
          await copySvg(source, profile, exportSettings.settings);
        }

        return { done: action, format: exportSettings.settings.format };
      },
    }),
  ];
}
