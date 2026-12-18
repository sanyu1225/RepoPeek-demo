# RepoPeek demo · File preview assignment

This mock take-home assignment demonstrates two levels of feedback in RepoPeek 0.2.2. No installation, scripts or real files are needed for the assignment. The file reader only formats a string.

Install [RepoPeek for Chrome](https://chromewebstore.google.com/detail/repopeek/phkajpfondahpgkbfiionffonpdgopji), enable automatic GitHub checks and reload the repository page.

| Page | What to expect |
| --- | --- |
| [Assignment](https://github.com/sanyu1225/RepoPeek-demo) | A bottom-right warning points to [the mock reader](src/assignment.ts#L5). The scanner recognizes a sensitive filename but cannot prove that a file was opened. |
| [README-only commit](https://github.com/sanyu1225/RepoPeek-demo/commit/db167017459358bb5ea6222b924a63c41d2c32d9) | A yellow **!** appears on the extension icon. Open the popup to see the line number. The old instructions at that commit describe version 0.2.1. |

The warning stays until you select **×** or leave the page. In the popup you can instead choose a timeout of 5, 10, 15 or 30 seconds.

## 繁體中文

這份模擬面試作業只有一個預覽函式，使用假資料，不會讀取檔案，也不需要安裝或執行專案。

開啟 RepoPeek 的「自動檢查 GitHub repo 並顯示提醒」，再重新整理此頁。使用 0.2.2 版時，可以比較兩種結果。

- 專案首頁會在右下角顯示警告，指向模擬讀取敏感檔名的那一行。按右上角的 × 可關閉，也可以在擴充套件中設定自動關閉時間。
- 切到[只有 README 的舊版](https://github.com/sanyu1225/RepoPeek-demo/commit/db167017459358bb5ea6222b924a63c41d2c32d9)，只會在擴充套件圖示顯示黃色驚嘆號。點開圖示即可查看提示。舊版文件中的彈窗說明適用於 0.2.1。
