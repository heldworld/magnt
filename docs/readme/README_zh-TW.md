<div align="center">

<img src="../assets/magnt-logo.png" alt="magnt：逆向一切 標誌" width="200">

# magnt：逆向一切

**看到喜歡的功能，弄清它的運作原理，深入到二進位層面。**

向你的程式開發 AI 代理詢問某個應用、遊戲或網站。magnt 讓它深入內部查看，<br />
解釋功能如何運作、展示證據，並為你的專案實作一個類似的版本。

[![GitHub stars](https://img.shields.io/github/stars/heldworld/rea?style=flat-square&logo=github)](https://github.com/heldworld/rea/stargazers)
[![MIT license](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · **繁體中文** · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../getting-started/installation.md"><img alt="開始使用" src="https://img.shields.io/badge/Get%20started-4493F8?style=for-the-badge" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="你的程式開發 AI 代理詢問 magnt：/usr/bin/true 是做什麼的。magnt 在 Hopper 中開啟它，找到位於 0x100000368 的進入點，並展示兩條指令：mov w0, #0x0 和 ret。程式回報成功並結束。" width="1000" />

<sub>magnt 為 AI 代理在 Hopper 中開啟一個真實程式。答案附上了背後的指令。</sub>

</div>

## magnt 能做什麼

在某個應用裡看到想加入自己產品的功能？讓你的 AI 代理用 magnt 去調查。即使沒有原始碼，它也能檢查這個應用、解釋功能如何運作、展示證據，並為你的專案實作一個類似的版本。

magnt 把你的 AI 代理連接到分析工具，用來檢查原生二進位檔案、JavaScript 和 Electron 應用、.NET 程式集以及網站。你也可以在終端機裡使用同樣的工具。分析在你自己的電腦上執行，結果會附上支撐每個結論的證據和限制。

## 快速開始

安裝好 [Node.js](https://nodejs.org/) 後，在你打算分析的專案之外的一個可信資料夾中執行：

```bash
npm install --global https://github.com/heldworld/rea/releases/latest/download/magnt.tgz
magnt setup
```

選擇你的 AI 代理，核准設定計畫，然後重新啟動 AI 代理。設定流程會先備份你現有的設定。原生分析可以使用你已有的 Hopper、Ghidra、IDA 或 Kuna；設定流程也可以在徵得你同意後為你安裝 Hopper。接著試試[你的第一次調查](../getting-started/mcp-prompts.md)。

之後要更新時，先執行 `magnt update`，再執行 `magnt setup`，或請你的 AI 代理更新 magnt。請只從本儲存庫取得 magnt。

設定流程支援[這些 AI 代理](../getting-started/installation.md#supported-agents)；其他支援本機 MCP 服務的 AI 代理可以使用[手動註冊](../getting-started/installation.md#mcp-registry)。[安裝指南](../getting-started/installation.md)也介紹了更新和疑難排解。

## 案例展示

### 恐龍遊戲：改變它的執行速度

<img src="../assets/readme/dino.jpg" alt="重建的恐龍遊戲正在跳躍，旁邊有速度滑桿，以及 AI 代理的回答：速度從 6 開始，只要低於 13，每次更新增加 0.001。" width="800" />

找到讓遊戲加速的規則，然後帶著速度滑桿把它重建出來。

### Notion：追蹤一次複製，從頁面到剪貼簿

<img src="../assets/readme/notion.jpg" alt="Notion 複製操作的路徑：從頁面經過 preload 和主程序到達 Electron 的剪貼簿，由 notion:clipboard:write 通道連接。" width="800" />

一步步追蹤 Notion 桌面應用如何複製文字和 HTML，並附上每一步的程式碼。

### Aegis：重建一個 Android 應用的登入驗證碼

<img src="../assets/readme/aegis.jpg" alt="一個示範：把時鐘時間轉換為 30 秒的時間區段和六位數驗證碼，旁邊是 AI 代理的回答：應用把時間區段編號與帳戶金鑰混合計算。" width="800" />

找出 Aegis 驗證器如何產生六位數登入驗證碼，然後用一個可以撥動的時鐘重建這個計算。

### DX-Ball：還原遊戲的聲音左右定位

<img src="../assets/readme/dx-ball.jpg" alt="DX-Ball 的聲音定位計算：從位於 0x00406400 的函式到可維護的 C 程式碼，並用 3,205 個原始案例驗證。" width="800" />

還原磚塊的位置如何決定你聽到撞擊聲的方向，並用 3,205 個案例把重建的 C 程式碼與原版對照檢查。
[重建專案儲存庫](https://github.com/N0zoM1z0/dx-ball)

### CTF：破解一個 flag 檢查程式

<img src="../assets/readme/ctf.jpg" alt="flag 檢查程式的其中一個遮罩只選中一個位置，旁邊是 AI 代理的回答：26 個遮罩給出 26 個方程式，解出它們就得到 flag。" width="800" />

找出 DownUnderCTF 中 masked squares 題目的檢查邏輯，把它們轉成方程式，並用原始程式確認 flag。

### TH04：還原 DOS 遊戲的環形彈幕

<img src="../assets/readme/th04.jpg" alt="兩個各含 16 顆子彈的彈幕環，一個方向固定，一個瞄準玩家，子彈之間相隔 16 個角度單位。" width="800" />

找出這款 PC-98 遊戲如何排列一圈子彈，並讓它瞄準玩家。
[重建專案儲存庫](https://github.com/N0zoM1z0/th04)

用 magnt 分析過有趣的東西？歡迎透過 [issue](https://github.com/heldworld/rea/issues) 或 [pull request](https://github.com/heldworld/rea/pulls) 分享，說明目標、你的問題和你的發現。

## magnt 的運作原理

1. **你提問**：向 AI 代理詢問你電腦上的某個應用、遊戲或網站。
2. **magnt 深入查看**：替 AI 代理檢查它，借助 Hopper、Ghidra 或 IDA 等工具，找到功能背後的程式碼。
3. **AI 代理閱讀證據**：包括程式碼、它在哪裡被使用，以及哪些地方仍然未知。它還可以繼續向 magnt 追問。
4. **AI 代理運用所學**：解釋這個功能，或者為你的專案實作並測試一個類似的版本。

AI 代理透過 MCP 連接 magnt，命令列工具也執行同樣的步驟。

<a id="current-status"></a>

## 可以分析什麼

magnt 支援原生二進位檔案、JavaScript 和 Electron 應用、網站、.NET 程式集、Android 應用、韌體，以及錄製下來的執行階段和網路活動。請見[支援的目標與執行需求](../reference/supported-targets.md)和[指南](../README.md)。

AI 代理還可以在程式執行時查看它的內部，例如讀取它的記憶體：可以用 Frida，在 Linux 上也可以用 GDB 或 Rizin。

<a id="choosing-a-deep-analysis-provider"></a>

進行原生反編譯時，請選擇支援你的目標格式和作業系統的分析提供者。請見[選擇深度分析提供者](../reference/supported-targets.md#choosing-a-deep-analysis-provider)。已經在用 Ghidra 或 IDA？請看[讓 AI 程式設計助手使用 Ghidra 或 IDA](../providers/ida-provider.md)。

## 其他內容

- **命令列工具。** 在終端機中執行同樣的分析，例如 `magnt analyze-javascript-application /path/to/app --json`。請見 [CLI 與 Evidence 指南](../getting-started/cli.md)。
- **供 AI 代理練習的環境。** 為錄製的網頁工作階段或 Linux 桌面應用建立一個本機副本，讓 AI 代理可以練習任務並檢查結果。請見[建立 RL 環境](../agent-environments.md)。

## 文件

- [安裝與設定](../getting-started/installation.md)：AI 代理註冊、提供者設定、更新和解除安裝。
- [就緒檢查與疑難排解](../getting-started/installation.md#check-readiness-for-your-task)：診斷特定 AI 代理或分析引擎。
- [CLI 與 Evidence](../getting-started/cli.md)：命令、提供者選擇、快照、匯入/匯出和結束狀態。
- [MCP 契約](../reference/mcp-contracts.md)和[AI 代理提示詞](../getting-started/mcp-prompts.md)：工具結果、工作階段和引導式調查。
- [工具目錄](../reference/mcp-contracts.md#generated-catalog)：自動產生的工具、提供者和 CLI 命令清單。

請依照 [SECURITY.md](../../SECURITY.md) 回報漏洞。

## 參與貢獻

歡迎幫助改進 magnt！你可以[提交 issue](https://github.com/heldworld/rea/issues) 回報錯誤或建議功能，也可以[提交 pull request](https://github.com/heldworld/rea/pulls) 改進程式碼或文件。開發設定和檢查請見 [CONTRIBUTING.md](../../CONTRIBUTING.md)，驗證流程請見[測試指南](../development/testing.md)。

感謝每一位使用 magnt、回報錯誤、測試建置和貢獻修正的朋友。

## 免責聲明

負責任使用的相關指引請見 [DISCLAIMER.md](../../DISCLAIMER.md)。

本專案對非法或未經授權使用的立場涵蓋所有 magnt 版本、分發管道和執行平台；
每份副本仍適用其隨附的授權。

magnt 用於合法的研究、教育、互通性、軟體保存，以及分析你擁有或獲准檢查的軟體。

## 授權條款

[MIT](../../LICENSE)

magnt 自行編寫的程式碼採用 MIT 授權；第三方內容保留各自的授權和著作權聲明。
依賴清單、授權原文及外部工具條款見[第三方聲明](../../THIRD_PARTY_NOTICES.md)。

**使用者須自行合法取得商用工具及所需使用權**，包括 IDA Pro / Hex-Rays 反編譯器、
Hopper 和 JEB，並遵守各自授權。magnt 不提供工具授權、金鑰或啟用權利；試用版和
展示版也須遵守廠商對使用者、功能、自動化及輸出分享的限制。不得使用破解副本、
竊取或違規共用金鑰，也不得繞過授權限制。本指引不變更 MIT 或第三方授權。
