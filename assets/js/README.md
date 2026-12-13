# 西瓜寮裁判所的程式結構

三個 HTML 入口都使用瀏覽器的 ES Modules。從專案根目錄執行 `python3 -m http.server 8000`，開啟 http://localhost:8000/ 即可試玩。GitHub Pages 直接提供靜態檔，無須打包。請使用支援 ES Modules、可選串連與 Object.hasOwn 的現代瀏覽器。

| 入口 | 控制器 | 資料與規則 | 畫面 |
| --- | --- | --- | --- |
| index.html | GameController | GameModel、Cases、Evidence、Rulings、RulingEvents | GameView、Artwork、ChronicleView |
| court3d.html | CourtController | CourtModel | CourtView |
| investigate.html | InvestigationController | InvestigationModel | InvestigationView |

## 修改位置

- 主線與返還案各自保留角色及卷證。修改各審級兩造時先對照 Rulings 和 Cases。兩個代理人的內部識別碼會依案件對應不同身分。
- 新增娛樂證物時，在 Evidence 補齊圖格和插話。GameModel.pick 在計分前就返回娛樂結果，GameController 負責安排插話及回到法庭。
- 新增按鈕時，在 GameView 加上 data-action 和必要的 data-arg0、data-arg1，並在 GameController 的 actions 註冊對應函式。遊戲內部透過模組匯入，不依賴全域 app。勘驗頁保留 parent.showRoleSelect 供返回選單。
- 3D 法庭可調整 CourtModel 的預設鏡位。CourtView 同時保留 WebGL 和軟體繪圖。勘驗場景的角色、卷證和進度放在 InvestigationModel。
- 音效和進度儲存分別由 services/Audio.js 與 services/Progress.js 管理。assets 目錄下舊版的三個 JS 路徑保留給尚未更新的頁面。

## 測試

在根目錄使用 Node.js 22 以上執行 `npm test`。測試使用 Node 內建測試工具，不需要安裝套件。瀏覽器另行檢查角色立繪、鏡頭、點按、音效和對話。
