; Rhumb additions to the Tauri NSIS installer (`bundle.windows.nsis.installerHooks`).
; Saved as UTF-8 with a BOM: the Ukrainian strings need it.
;
; The app keeps its saves in $APPDATA\${BUNDLEID}. The "Delete app data" box of
; the Tauri uninstaller removes that folder.

!include nsDialogs.nsh

!define RHUMB_LANG_UKRAINIAN 1058

; The language chosen here becomes the language of the app on its first start
!macro NSIS_HOOK_POSTINSTALL
  Push $0
  CreateDirectory "$APPDATA\${BUNDLEID}"
  FileOpen $0 "$APPDATA\${BUNDLEID}\installer-language" w
  ${If} $LANGUAGE = ${RHUMB_LANG_UKRAINIAN}
    FileWrite $0 "uk"
  ${Else}
    FileWrite $0 "en"
  ${EndIf}
  FileClose $0
  Pop $0
!macroend

; A page before the last one that shows where the saves are
!macro NSIS_HOOK_PREFINISHPAGE
  Page custom RhumbSavesPage

  Function RhumbSavesPage
    ${If} $PassiveMode = 1
    ${OrIf} $UpdateMode = 1
      Abort
    ${EndIf}

    ${If} $LANGUAGE = ${RHUMB_LANG_UKRAINIAN}
      StrCpy $1 "Ваші збереження"
      StrCpy $2 "Де ${PRODUCTNAME} зберігає діаграми та стандарти."
      StrCpy $3 "Папка збережень (змінити не можна):"
      StrCpy $4 "Оновлення не чіпає цю папку. Під час видалення програми її можна стерти: позначте пункт про видалення даних застосунку."
    ${Else}
      StrCpy $1 "Your saves"
      StrCpy $2 "Where ${PRODUCTNAME} keeps diagrams and standards."
      StrCpy $3 "Saves folder (cannot be changed):"
      StrCpy $4 "Updates leave this folder alone. When uninstalling, you can erase it by ticking the option to delete the application data."
    ${EndIf}

    !insertmacro MUI_HEADER_TEXT "$1" "$2"
    nsDialogs::Create 1018
    Pop $0

    ${NSD_CreateLabel} 0 0 100% 12u "$3"
    Pop $0
    ${NSD_CreateText} 0 14u 100% 13u "$APPDATA\${BUNDLEID}"
    Pop $0
    EnableWindow $0 0
    ${NSD_CreateLabel} 0 38u 100% 36u "$4"
    Pop $0

    nsDialogs::Show
  FunctionEnd
!macroend
