use tauri::menu::{Menu, MenuBuilder, MenuEvent, MenuItem, SubmenuBuilder};
use tauri::{AppHandle, Emitter, Runtime};
use tauri_plugin_opener::OpenerExt;

const REPOSITORY_URL: &str = "https://git.nykon.me/rhumb";

pub fn build<R: Runtime>(app: &AppHandle<R>) -> tauri::Result<Menu<R>> {
  let item =
    |id: &str, text: &str, keys: Option<&str>| MenuItem::with_id(app, id, text, true, keys);

  let file = SubmenuBuilder::new(app, "File")
    .item(&item("export", "Export Diagram...", Some("CmdOrCtrl+E"))?)
    .item(&item("copy-svg", "Copy as SVG", Some("CmdOrCtrl+Shift+C"))?)
    .separator()
    .item(&item("saves-folder", "Open Saves Folder", None)?)
    .separator()
    .quit()
    .build()?;

  let edit = SubmenuBuilder::new(app, "Edit");

  #[cfg(target_os = "macos")]
  let edit = edit.undo().redo().separator();
  let edit = edit.cut().copy().paste().select_all().build()?;

  let view = SubmenuBuilder::new(app, "View")
    .item(&item("editor", "Editor", Some("CmdOrCtrl+1"))?)
    .item(&item("docs", "Documentation", Some("CmdOrCtrl+2"))?)
    .separator()
    .fullscreen()
    .build()?;

  let help = SubmenuBuilder::new(app, "Help")
    .item(&item("about", "About Rhumb", None)?)
    .item(&item("repository", "Source Code", None)?)
    .build()?;

  let menu = MenuBuilder::new(app);

  #[cfg(target_os = "macos")]
  let menu = menu.item(
    &SubmenuBuilder::new(app, "Rhumb")
      .about(None)
      .separator()
      .services()
      .separator()
      .hide()
      .hide_others()
      .show_all()
      .separator()
      .quit()
      .build()?,
  );

  menu.items(&[&file, &edit, &view, &help]).build()
}

pub fn handle<R: Runtime>(app: &AppHandle<R>, event: MenuEvent) {
  let id = event.id().as_ref();

  if id == "repository" {
    let _ = app.opener().open_url(REPOSITORY_URL, None::<&str>);
  } else {
    let _ = app.emit("menu", id);
  }
}
