use std::path::Path;

const MARKDOWN_EXTENSIONS: [&str; 4] = ["md", "markdown", "mdown", "txt"];

#[tauri::command]
fn read_markdown_file(path: String) -> Result<String, String> {
    let is_markdown = Path::new(&path)
        .extension()
        .and_then(|ext| ext.to_str())
        .is_some_and(|ext| MARKDOWN_EXTENSIONS.contains(&ext.to_lowercase().as_str()));

    if !is_markdown {
        return Err("Unsupported file type".into());
    }

    std::fs::read_to_string(&path).map_err(|err| err.to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![read_markdown_file])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
