import { flushSync } from "react-dom";

import type { EditorPageModel } from "../../model/use-editor-page";
import type { EditorBridge } from "../editor-bridge";

/**
 * Applies a change and waits for the page to draw it, so the next action
 * reads the state the change produced and not the one before it.
 */
export function commit(
  bridge: EditorBridge,
  change: (page: EditorPageModel) => void,
): EditorPageModel {
  flushSync(() => {
    change(bridge.current);
  });

  return bridge.current;
}
