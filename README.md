# RepoPeek demo · VS Code workspace

This mock take-home assignment demonstrates what RepoPeek can flag before you open a workspace. View it on GitHub. No clone, dependencies or commands are needed.

## Try the extension

1. Install [RepoPeek for Chrome](https://chromewebstore.google.com/detail/repopeek/phkajpfondahpgkbfiionffonpdgopji), enable automatic GitHub checks and reload the [repository homepage](https://github.com/sanyu1225/RepoPeek-demo).
2. Look for a bottom-right warning about sensitive file access and a network request in the same file. Follow the warning to review the scanned commit.
3. Compare the two findings below. The source warning and the workspace setting are independent.

| Evidence | What the example actually does |
| --- | --- |
| [Workspace task](.vscode/tasks.json#L9) | Declares a folder-open trigger. It has no command or dependencies and cannot launch the preview. |
| [Mock preview](.vscode/preview.ts#L6-L7) | A sensitive-looking filename appears alongside a call named `fetch`. Both functions are local stubs. No file is read, no request is made, and no data is sent. |

For comparison, open the [README-only commit](https://github.com/sanyu1225/RepoPeek-demo/commit/db167017459358bb5ea6222b924a63c41d2c32d9). Version 0.2.2 shows a yellow **!** on the extension icon for that example. Version 0.2.1 shows a banner.

## 繁體中文

這是模擬面試作業。只要在 RepoPeek 擴充套件開啟自動檢查，重新整理 GitHub 專案首頁即可體驗，不用下載或執行任何檔案。

右下角的警告會指向 [.vscode/preview.ts](.vscode/preview.ts#L6-L7)。同一檔案出現敏感檔名與 `fetch`，但兩個函式都只回傳假資料，不會讀檔、連線或傳送資料。

點選警告開啟完整報告，還能看到 [.vscode/tasks.json](.vscode/tasks.json#L9) 的資料夾開啟設定。這個任務沒有命令或相依任務，不會啟動預覽程式。兩項提示提供不同的檢查線索，無法據此認定資料已外洩。
