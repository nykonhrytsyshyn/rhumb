#[cfg(desktop)]
mod menu;

#[cfg(desktop)]
use tauri::{window::Color, Manager, Theme};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
  let builder = tauri::Builder::default()
    .plugin(tauri_plugin_dialog::init())
    .plugin(tauri_plugin_fs::init())
    .plugin(tauri_plugin_opener::init());

  #[cfg(desktop)]
  let builder = builder
    .setup(|app| {
      let Some(window) = app.get_webview_window("main") else {
        return Ok(());
      };

      if cfg!(target_os = "macos") {
        app.set_menu(menu::build(app.handle())?)?;
        app.on_menu_event(menu::handle);
      } else {
        window.set_decorations(false)?;
      }

      let colour = if matches!(window.theme(), Ok(Theme::Dark)) {
        Color(9, 9, 11, 255)
      } else {
        Color(255, 255, 255, 255)
      };
      window.set_background_color(Some(colour))?;
      window.show()?;

      Ok(())
    });

  builder
    .run(tauri::generate_context!())
    .expect("error while running Rhumb");
}
