import { useEffect, useLayoutEffect } from "react";

import { agentActions } from "@shared/agent";

import type { EditorPageModel } from "../../model/use-editor-page";
import { diagramActions } from "../diagram-actions";
import { editorBridge } from "../editor-bridge";
import { exportActions } from "../export-actions";
import { libraryActions } from "../library-actions";
import { profileActions } from "../profile-actions";

/**
 * Makes the open editor drivable by name: while the page is on screen its
 * actions are in the registry, and they act on whatever it shows at the time.
 */
export function useEditorAgentActions(page: EditorPageModel): void {
  useLayoutEffect(() => {
    editorBridge.set(page);
  });

  useEffect(() => {
    const unregister = agentActions.register(
      ...diagramActions(editorBridge),
      ...profileActions(editorBridge),
      ...exportActions(editorBridge),
      ...libraryActions(editorBridge),
    );

    return () => {
      unregister();
      editorBridge.clear();
    };
  }, []);
}
