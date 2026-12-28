# 貢獻指南

感謝你願意協助改進 SolarWeather。這份文件說明如何回報問題、設定開發環境，以及送出 Pull Request（PR）前必須符合的條件。

[回報問題](#回報問題) · [開發環境](#開發環境) · [開發流程](#開發流程) · [程式碼規範](#程式碼規範) · [測試](#測試) · [新增或修改星球](#新增或修改星球) · [資料與 API](#資料與-api) · [送出 PR](#送出-pr)

## 開始之前

- **小修正**（錯字、明確的錯誤、數據更正）可以直接送 PR。
- **較大的改動**（新功能、新套件、調整架構或版面）請先開 [Issue](https://github.com/KutsunaSubaRya/Not-Earth-Weather/issues) 討論，確認方向後再動手。
- **不收錄地球**。手機內建的天氣 App 已經能查，這是刻意不收錄的。

## 回報問題

請先搜尋是否已有相同的 Issue。回報錯誤時請附上：

1. 重現步驟，以及預期和實際的結果
2. 出現問題的星球與網址，例如 `?body=saturn`
3. 瀏覽器、作業系統與裝置
4. 截圖，或開發者工具 Console 的錯誤訊息

回報科學數據有誤時，請附上可查證的來源，例如 NASA 或期刊論文。

**安全性問題請勿公開回報。** 請到 repo 的 [Security](https://github.com/KutsunaSubaRya/Not-Earth-Weather/security) 頁面私下回報。

## 開發環境

| 工具 | 版本 | 用途 |
| --- | --- | --- |
| Node.js | 24.11 以上的 24.x | 與 CI 相同 |
| pnpm | 9.15.0 | 與 CI 相同，請勿改用 npm 或 yarn |
| curl、jq | 不限 | 抓取每日資料與執行測試 |
| Docker | 不限 | 只有修改容器相關檔案時需要 |

Fork 並 clone 後，在專案目錄執行：

```bash
pnpm install
pnpm dev
```

開啟 <http://localhost:3000>。`pnpm install` 會一併啟用 pre-commit 檢查。

**不需要 API Token 就能開發。** 沒有每日資料時，網站會使用內建的基準數據。需要真實資料時，[申請 Token](https://api.le-systeme-solaire.net/generatekey.html)，將 `.env.example` 複製為 `.env` 並填入，再執行 `pnpm fetch:weather`。

## 開發流程

1. 從最新的 `main` 建立分支，名稱使用 `<類型>/<簡短描述>`，例如 `feat/add-triton`、`fix/forecast-date`。
2. 一個分支只處理一件事。無關的重構或格式調整請另開 PR。
3. 修改程式，並補上對應的測試。
4. 執行[送出前的檢查](#送出前的檢查)。
5. 送出 PR 到 `main`。

### Commit 訊息

採用 [Conventional Commits](https://www.conventionalcommits.org/zh-hant/v1.0.0/)，以英文祈使句撰寫：

```text
feat: add Triton
fix: keep the previous snapshot when NASA is unavailable
```

| 類型 | 用途 |
| --- | --- |
| `feat` | 新功能 |
| `fix` | 修正錯誤 |
| `docs` | 只改文件 |
| `refactor` | 不影響行為的重構 |
| `test` | 新增或調整測試 |
| `ci` | GitHub Actions |
| `chore` | 套件、設定等其他維護 |

每次 commit 時，pre-commit 會以 ESLint 檢查並自動修正暫存的 `.ts`、`.vue`、`.mjs` 檔案。請修正錯誤，**不要用 `--no-verify` 略過！不要用 `--no-verify` 略過！不要用 `--no-verify` 略過！**

## 程式碼規範

ESLint 會檢查格式與部分寫法，其餘在審查時確認。

**TypeScript 與 Vue**

- 使用 Composition API 與 `<script setup lang="ts">`。
- 函式使用 `const` 箭頭函式，不使用 `function` 宣告。
- 優先使用 early return，減少巢狀結構。
- 明確定義型別，避免使用 `any`。
- 命名要能說明用途。元件的事件處理函式以 `handle` 開頭，例如 `handleSelect`。

**樣式與介面**

- 使用 Tailwind class，不寫 `<style>` 區塊。
- 介面文字使用繁體中文。
- 圖示使用 `i-lucide-*`。
- 同時確認手機與桌面版面。

**無障礙**

- 可點擊的元素使用原生 `<button>` 或 `<a>`，確保能以鍵盤操作。
- 只有圖示、沒有文字的按鈕必須加上 `aria-label`。

**檔案位置**

| 內容 | 位置 |
| --- | --- |
| 頁面、元件、composable | `app/` |
| 星球設定 | `app/data/planets/` |
| 讀取每日資料的 API | `server/` |
| 前後端共用的型別與函式 | `shared/` |
| 抓取腳本、容器排程 | `scripts/`、`docker/` |

## 測試

| 目錄 | 適用範圍 |
| --- | --- |
| `test/unit/` | 不依賴 Nuxt 的邏輯、伺服器函式與抓取腳本 |
| `test/nuxt/` | 元件、composable，以及使用 Nuxt 自動匯入的程式 |

- 新功能必須有測試；修正錯誤時，請加入能重現該錯誤的測試。
- 測試不得連到外部 API。抓取腳本的測試使用 `test/fixtures/curl` 模擬回應。
- 行、函式、分支與陳述式的覆蓋率都必須達到 80%，否則 CI 會失敗。請補測試，不要調低門檻。

開發時可以只跑單一檔案：

```bash
pnpm test test/unit/planets.test.ts
```

## 新增或修改星球

1. 在 `app/data/planets/` 新增 `<id>.json`。欄位定義在 `app/types/planet.ts`，太陽系天體可參考 `mars.json`，系外行星可參考 `k2-18-b.json`。
2. 在 `public/planets/` 新增同名的 `<id>.svg`。
3. 在 `app/data/planetsFallback.ts` 匯入，並放到適當的順序。系外行星還要在 `scripts/fetch-weather.sh` 的 `EXOPLANET_NAMES` 加上名稱。
4. 更新 `test/unit/planets.test.ts` 裡的星球數量。
5. 更新 `README.md` 與 `README.en.md` 的簡介與星球圖鑑。

填寫設定時請注意：

| 欄位 | 規則 |
| --- | --- |
| `apiId` | 太陽系天體使用 Solar System OpenData 的代碼，多為法文，例如土星是 `saturne`；系外行星使用 NASA Exoplanet Archive 的 `pl_name`，例如 `55 Cnc e` |
| `physics.avgTemp` | **克耳文（K）**，不是攝氏。系外行星使用平衡溫度 |
| `physics.gravity` | m/s² |
| `physics.sideralRotation` | 只用於太陽系天體。單位為小時，逆行自轉為負值 |
| `physics.orbitalPeriod` | 只用於系外行星。單位為地球日 |
| `physics.distance` | 只用於系外行星。單位為光年，網站依此欄位分組並標示距離 |
| `dayOffset`、`nightOffset` | 高溫與低溫相對平均溫度的差距，前者必須較大 |
| `atmosphere` | 各成分的百分比合計為 100；沒有大氣或成分未知時填 `[]`，並在 `atmosphereNote` 說明 |

請在 PR 附上數據來源。SVG 必須是自己的作品，或授權允許在 MIT 專案中使用。

## 資料與 API

每日只抓取一次、所有訪客共用同一份資料，是這個專案的核心設計。相關改動必須維持以下原則：

- **訪客不得觸發外部 API。** 外部請求只能由 `scripts/fetch-weather.sh` 發出。
- **留意自己 Token 使用場景。** 不可放進 `NUXT_PUBLIC_*`、前端程式碼或紀錄檔。
- **來源失敗時網站仍要正常顯示。** 先沿用前一份資料，沒有的話使用內建數據。
- **API 的 `0` 代表沒有資料**，必須改用內建數據。
- **換日時間是 UTC+8 6:00**，資料與網站日期都以此為準。
- 改變 `/api/weather` 的資料格式時，請一併更新 `app/composables/useSolarWeather.ts` 裡 `localStorage` 鍵的版本號，避免讀到舊格式。

## 送出 PR

### 送出前的檢查

```bash
pnpm lint
pnpm typecheck
pnpm test:coverage
pnpm build
```

修改 `Dockerfile`、`docker-compose.yml`、`docker/` 或 `scripts/` 時，也請執行 `docker compose up -d --build`，確認容器能正常啟動。

### PR 內容

- 說明**改了什麼**與**為什麼**，有相關 Issue 請寫上 `Closes #編號`。
- 畫面有變動時，附上手機與桌面的前後截圖。
- 新增套件時，說明為什麼需要它，並一起提交 `pnpm-lock.yaml`。
- 修改 README 時，中英文版本要同步更新。
- 不要提交 `.env`、Token 或 `.data/` 的內容。

### 審查與合併

- CI 會執行 lint、型別檢查與測試，全部通過才會合併。
- 請以新的 commit 回應審查意見，方便對照修改內容。
- **合併到 `main` 會自動部署到正式網站**，因此每個 PR 都必須是可以直接上線的狀態。

## 授權

送出貢獻即表示你同意以本專案的 [MIT License](LICENSE) 釋出，並確認你有權提供這些內容。
