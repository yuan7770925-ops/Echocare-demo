# 粵語長者照護指令助手 · 演示版

<p align="center">
  <img src="screenshots/elderly.png" width="220" alt="長者端" />
  <img src="screenshots/helper.png" width="220" alt="外傭端" />
  <img src="screenshots/family.png" width="220" alt="家人端" />
</p>

純前端、手機優先的互動演示：幫助香港家庭長者（說粵語）向外傭傳達日常指令，並讓家人查看進度。

> ⚠️ 本專案僅供方向評估演示：無後端、無資料庫、無登入，語音辨識以預置文字模擬。

## 線上預覽

啟用 GitHub Pages 後：<https://yuan7770925-ops.github.io/Echocare-demo/>

## 三個角色

| 角色 | 語言 | 主要功能 |
| --- | --- | --- |
| 長者 | 繁體中文 | 按住說話 / 打字輸入指令；收到外傭提問後以語音或文字回覆 |
| 外傭（helper） | English | 查看今日任務、點 Ask 提問、勾選完成、打字發問（演示） |
| 家人 | 繁體中文 | 只讀今日摘要與任務列表 |

## 功能亮點

- **長者端**：直徑 220px 的按住說話按鈕（脈衝動畫）、2 秒模擬辨識、預置指令卡片、「啱 / 講多次」、3 秒自動返回；另有文字輸入區。
- **問題頁**：黃色橫幅 + 數字角標，按住講或打字回答，送出後回覆同步到外傭端。
- **外傭端**：4 條預置任務；Ask 後任務置頂變黃並顯示 `Waiting for confirmation`；長者回覆後顯示 `Elderly replied: '…'` 並恢復可勾選；黃色系統提示卡 + 打字發問演示。
- **家人端**：動態摘要 `Today: 4 instructions delivered · 2 confirmed · 1 unclear`，只讀任務列表。
- **跨角色聯動**：頂部「切換角色」可完整走通 Ask → 長者回覆 → 外傭更新 → 家人摘要變化。

## 演示流程（建議）

1. 首頁點「我是家人」→ 看到摘要 `4 · 2 · 1`。
2. 右上角「切換角色」→「I am helper」→ 對任一任務點 **Ask**（任務置頂變黃）。
3. 「切換角色」→「我係長者」→ 點黃色橫幅 → 按住講或打字回答 → 傳送。
4. 切回外傭端 → 卡片顯示 `Elderly replied: '…'`，可勾選完成。
5. 切回家人端 → 摘要數字已聯動更新。

## 本地運行

**方式一：直接打開**

雙擊 `index.html` 即可（需保持 `index.html`、`styles.css`、`app.js` 在同一資料夾）。

**方式二：本地靜態伺服器（推薦）**

```bash
python3 -m http.server 8000
```

然後打開 <http://localhost:8000>。

## 目錄結構

```
.
├── index.html        # 入口頁
├── styles.css        # 全局樣式（淺棕 + 柔和黃）
├── app.js            # 全部互動邏輯（原生 JS）
├── screenshots/      # README 截圖
├── PRD.md            # 產品需求規格
├── coding plan.md    # 分階段開發計劃與進度
└── .nojekyll         # 讓 GitHub Pages 原樣輸出靜態檔
```

## 技術

- 原生 HTML / CSS / JavaScript，無框架、無構建步驟、無外部依賴。
- 手機優先（≤430px 容器），桌面端居中顯示。
- 狀態保存在記憶體：`state` + `elderly` + `helperTasks`。

## 部署到 GitHub Pages

1. 在 GitHub 建立一個名為 `Echocare-demo` 的 repository（**Public**，不要勾選自動生成 README）。
2. 在本機推送：

```bash
git remote add origin https://github.com/yuan7770925-ops/Echocare-demo.git
git branch -M main
git push -u origin main
```

3. 進入 repo → **Settings → Pages** → Source 選 **Deploy from a branch** → Branch 選 `main` / `(root)` → **Save**。
4. 約 1 分鐘後訪問 <https://yuan7770925-ops.github.io/Echocare-demo/>。

## 已知限制

- 語音辨識為預置文字模擬，非真實錄音。
- 外傭端的「打字發問」僅作 UI 演示，不會真正送到長者端；跨角色提問以任務上的 **Ask** 為準。
- 重新整理頁面後狀態會重置（無後端持久化）。

## 文檔

- [PRD.md](PRD.md)
- [coding plan.md](coding%20plan.md)
