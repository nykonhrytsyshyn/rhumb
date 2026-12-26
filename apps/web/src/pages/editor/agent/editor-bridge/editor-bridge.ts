import type { EditorPageModel } from "../../model/use-editor-page";

/**
 * The editor keeps its state in React, so the actions reach it through the
 * page that is on screen: the page hands over its latest model on every
 * render, and the actions read it when they run.
 */
export class EditorBridge {
  private page: EditorPageModel | undefined;

  public set(page: EditorPageModel): void {
    this.page = page;
  }

  public clear(): void {
    this.page = undefined;
  }

  public get current(): EditorPageModel {
    if (this.page === undefined) {
      throw new Error("The editor is not open on this page");
    }

    return this.page;
  }
}

export const editorBridge = new EditorBridge();
