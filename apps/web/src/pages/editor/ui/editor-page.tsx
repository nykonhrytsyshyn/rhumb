import { type JSX, useLayoutEffect, useState } from "react";

import { IconCommand } from "@tabler/icons-react";
import { useRouterState } from "@tanstack/react-router";

import { EXPORT_FORMAT_LABELS } from "@rhumb/export";

import { DiagramCanvas } from "@widgets/diagram-canvas";
import { EditorPanel, useLayoutEditor } from "@widgets/editor-panel";

import { LanguageSwitcher } from "@features/i18n";
import { ThemeToggler } from "@features/theme";

import { SHORTCUTS } from "@shared/config/shortcuts";
import { useI18n } from "@shared/i18n";
import {
  paletteStore,
  usePaletteContribution,
} from "@shared/lib/command-palette";
import { useHotkeys } from "@shared/lib/use-hotkeys";
import { usePageMeta } from "@shared/lib/use-page-meta";
import { Button } from "@shared/ui/button";
import { ShortcutKeys } from "@shared/ui/shortcut-keys";
import { Tooltip, TooltipContent, TooltipTrigger } from "@shared/ui/tooltip";

import { useEditorAgentActions } from "../agent";
import { EDITOR_TABS } from "../config/editor-tabs";
import { isExportBlocked } from "../lib/is-export-blocked";
import { useDeveloperMode } from "../model/use-developer-mode";
import { useEditorPage } from "../model/use-editor-page";
import { useExportActions } from "../model/use-export-actions";
import { useExportDialog } from "../model/use-export-dialog";
import { CanvasMenuItems } from "./canvas-menu-items";
import { CanvasPalette, useDiagramCommands } from "./command-palette";
import { RepositoryButton } from "./diagram";
import {
  ActionsSection,
  CodeTab,
  ConfigTab,
  DocsTab,
  LibraryTab,
  SamplesSection,
} from "./panel";
import { ShortcutsDialog } from "./shortcuts-dialog";

export function EditorPage(): JSX.Element {
  const { t, language } = useI18n();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const page = useEditorPage();
  const developer = useDeveloperMode();
  const layout = useLayoutEditor();

  useEditorAgentActions(page);

  const exportActions = useExportActions(
    page.source,
    page.editor.active,
    page.exportSettings.settings,
    page.currentDiagramName,
  );
  const exportDialog = useExportDialog();
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  const busy = exportActions.busy !== null;
  const exportBlocked = isExportBlocked(
    page.editor.active,
    busy,
    page.rendered.size,
    page.exportSettings.settings,
  );

  usePaletteContribution("editor", {
    order: 1,
    groups: useDiagramCommands({
      page,
      actions: exportActions,
      blocked: exportBlocked,
      onExportSettings: () => {
        exportDialog.onOpenChange(true);
      },
      onShortcuts: () => {
        setShortcutsOpen(true);
      },
    }),
    onLanguage: page.followLanguage,
  });

  function togglePanel(): void {
    page.setPanelOpen(!page.panelOpen);
  }

  useHotkeys([
    { shortcut: SHORTCUTS.panel, run: togglePanel },
    {
      shortcut: SHORTCUTS.help,
      run: () => {
        setShortcutsOpen(true);
      },
    },
    {
      shortcut: SHORTCUTS.exportSettings,
      run: () => {
        exportDialog.onOpenChange(true);
      },
    },
    {
      shortcut: SHORTCUTS.download,
      run: () => {
        if (!exportBlocked) {
          void exportActions.run("download");
        }
      },
    },
  ]);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = previousOverflow;
    };
  }, []);

  usePageMeta({
    title: t("site.meta.editorTitle"),
    description: t("site.meta.editorDescription"),
    path: pathname,
    language,
  });

  const tabs = EDITOR_TABS.map((tab) => ({
    value: tab.value,
    label: t(tab.labelKey),
    icon: tab.icon,
  }));

  return (
    <main data-editor className="fixed inset-0 flex overflow-hidden">
      <h1 className="sr-only">
        {t("common.app.name")}: {t("common.app.tagline")}
      </h1>

      <EditorPanel
        open={page.panelOpen}
        onOpenChange={page.setPanelOpen}
        defaultTab="code"
        size={layout.size}
        editing={layout.editing}
      >
        <EditorPanel.Handle />

        <EditorPanel.Body>
          <EditorPanel.Tabs tabs={tabs} />

          <EditorPanel.Content>
            <EditorPanel.Pane value="code" fill>
              <CodeTab
                source={page.source}
                onSourceChange={page.setSource}
                error={page.rendered.error}
              />
            </EditorPanel.Pane>

            <EditorPanel.Pane value="config">
              <ConfigTab
                editor={page.editor}
                onProfileSelect={page.selectProfile}
                onProfileRemove={page.removeProfile}
                library={page.library}
                developer={developer}
                onEditLayout={layout.start}
              />
            </EditorPanel.Pane>

            <EditorPanel.Pane value="library">
              <LibraryTab
                source={page.source}
                profileId={page.editor.selected.id}
                library={page.library}
                currentId={page.currentDiagramId}
                onCurrentChange={page.setCurrentDiagramId}
                onOpen={page.openDiagram}
              />
            </EditorPanel.Pane>

            <EditorPanel.Pane value="docs">
              <DocsTab />
            </EditorPanel.Pane>

            {developer.enabled && (
              <SamplesSection onSelect={page.selectSample} />
            )}

            <ActionsSection
              model={page.exportSettings}
              actions={exportActions}
              dialog={exportDialog}
              profile={page.editor.active}
              rendered={page.rendered}
              diagramName={page.currentDiagramName}
            />
          </EditorPanel.Content>
        </EditorPanel.Body>
      </EditorPanel>

      <EditorPanel.LayoutEditor layout={layout} />

      <DiagramCanvas state={page.rendered} fitKey={page.fitKey}>
        <DiagramCanvas.Menu
          items={
            <CanvasMenuItems
              actions={exportActions}
              format={EXPORT_FORMAT_LABELS[page.exportSettings.settings.format]}
              blocked={exportBlocked}
              svgBlocked={busy}
              panelOpen={page.panelOpen}
              onPanelToggle={togglePanel}
              onExportSettings={() => {
                exportDialog.onOpenChange(true);
              }}
              onShortcuts={() => {
                setShortcutsOpen(true);
              }}
            />
          }
        >
          <DiagramCanvas.Viewport />
        </DiagramCanvas.Menu>

        <DiagramCanvas.Empty />

        <DiagramCanvas.Slot position="top-left">
          <EditorPanel.Toggle
            open={page.panelOpen}
            onOpenChange={page.setPanelOpen}
          />
        </DiagramCanvas.Slot>

        <DiagramCanvas.Slot position="top-right">
          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    className="bg-background"
                    aria-label={t("common.palette.title")}
                    onClick={() => {
                      paletteStore.setOpen(true);
                    }}
                  />
                }
              >
                <IconCommand />
              </TooltipTrigger>

              <TooltipContent>
                {t("common.palette.title")}
                <ShortcutKeys shortcut={SHORTCUTS.palette} />
              </TooltipContent>
            </Tooltip>
            <DiagramCanvas.Toolbar />
          </div>
        </DiagramCanvas.Slot>

        <DiagramCanvas.Alert />

        <CanvasPalette />

        <DiagramCanvas.Slot position="bottom-left">
          <DiagramCanvas.GridToggle />
          <DiagramCanvas.PendingBadge />
        </DiagramCanvas.Slot>

        <DiagramCanvas.Slot position="bottom-right">
          <LanguageSwitcher onChange={page.followLanguage} />
          <ThemeToggler />
          <RepositoryButton />
        </DiagramCanvas.Slot>
      </DiagramCanvas>

      <ShortcutsDialog open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
    </main>
  );
}
