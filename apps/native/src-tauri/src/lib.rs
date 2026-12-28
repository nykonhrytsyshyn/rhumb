#[cfg(desktop)]
mod menu;

#[cfg(desktop)]
use tauri::{Manager, Theme, window::Color};
#[cfg(desktop)]
use tauri_plugin_window_state::{StateFlags, WindowExt};

#[cfg(desktop)]
const WINDOW_STATE: StateFlags = StateFlags::SIZE
  .union(StateFlags::POSITION)
  .union(StateFlags::MAXIMIZED);

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
  let builder = tauri::Builder::default()
    .plugin(tauri_plugin_dialog::init())
    .plugin(tauri_plugin_fs::init())
    .plugin(tauri_plugin_opener::init());

  #[cfg(desktop)]
  let builder = builder
    .plugin(
      tauri_plugin_window_state::Builder::new()
        .with_state_flags(WINDOW_STATE)
        .skip_initial_state("main")
        .build(),
    )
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
      window.restore_state(WINDOW_STATE)?;
      window.show()?;

      Ok(())
    });

  builder
    .run(tauri::generate_context!())
    .expect("error while running Rhumb");
}
