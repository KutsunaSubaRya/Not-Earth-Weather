<div align="center">

<img src="public/favicon.svg" width="120" alt="SolarWeather 圖示">

# SolarWeather 太陽系天氣預報

**繁體中文** | [English](README.en.md)

以 iOS「天氣」App 為靈感的網站，可查看 16 個太陽系天體與 16 顆系外行星的天氣，從太陽、冥王星到 1,799 光年外的 Kepler-452 b，唯獨沒有地球。

[![CI/CD](https://img.shields.io/github/actions/workflow/status/KutsunaSubaRya/Not-Earth-Weather/cd.yaml?branch=main&style=flat-square&label=CI%2FCD)](https://github.com/KutsunaSubaRya/Not-Earth-Weather/actions/workflows/cd.yaml)
[![測試覆蓋率](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FKutsunaSubaRya%2FNot-Earth-Weather%2Fbadges%2Fcoverage-summary.json&query=%24.total.lines.pct&suffix=%25&style=flat-square&label=coverage&color=2ea44f)](https://github.com/KutsunaSubaRya/Not-Earth-Weather/actions/workflows/cd.yaml)
[![Stars](https://img.shields.io/github/stars/KutsunaSubaRya/Not-Earth-Weather?style=flat-square&color=f5b301)](https://github.com/KutsunaSubaRya/Not-Earth-Weather/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/KutsunaSubaRya/Not-Earth-Weather?style=flat-square)](https://github.com/KutsunaSubaRya/Not-Earth-Weather/commits/main)
[![License](https://img.shields.io/github/license/KutsunaSubaRya/Not-Earth-Weather?style=flat-square)](LICENSE)

[**線上網站**](https://alien-weather.subarya.me) · [星球圖鑑](#星球圖鑑) · [使用 Docker 執行](#使用-docker-執行) · [本機開發](#本機開發) · [每日資料更新](#每日資料更新)

<p><img src="docs/images/desktop.webp" alt="桌面版：土星的天氣預報"></p>
<p><img src="docs/images/mobile.webp" alt="手機版：太陽、妊神星、HD 189733 b 與冥王星"></p>

</div>

## 星球圖鑑

### 太陽系

<table align="center">
  <tr>
    <td align="center" width="105"><img src="public/planets/sun.svg" width="72" height="72" alt=""><br><b>太陽</b><br>5505°C</td>
    <td align="center" width="105"><img src="public/planets/mercury.svg" width="72" height="72" alt=""><br><b>水星</b><br>167°C</td>
    <td align="center" width="105"><img src="public/planets/venus.svg" width="72" height="72" alt=""><br><b>金星</b><br>464°C</td>
    <td align="center" width="105"><img src="public/planets/moon.svg" width="72" height="72" alt=""><br><b>月球</b><br>−20°C</td>
    <td align="center" width="105"><img src="public/planets/mars.svg" width="72" height="72" alt=""><br><b>火星</b><br>−63°C</td>
    <td align="center" width="105"><img src="public/planets/ceres.svg" width="72" height="72" alt=""><br><b>穀神星</b><br>−105°C</td>
    <td align="center" width="105"><img src="public/planets/jupiter.svg" width="72" height="72" alt=""><br><b>木星</b><br>−108°C</td>
    <td align="center" width="105"><img src="public/planets/europa.svg" width="72" height="72" alt=""><br><b>歐羅巴</b><br>−171°C</td>
  </tr>
  <tr>
    <td align="center" width="105"><img src="public/planets/saturn.svg" width="72" height="72" alt=""><br><b>土星</b><br>−139°C</td>
    <td align="center" width="105"><img src="public/planets/titan.svg" width="72" height="72" alt=""><br><b>泰坦星</b><br>−179°C</td>
    <td align="center" width="105"><img src="public/planets/uranus.svg" width="72" height="72" alt=""><br><b>天王星</b><br>−197°C</td>
    <td align="center" width="105"><img src="public/planets/neptune.svg" width="72" height="72" alt=""><br><b>海王星</b><br>−218°C</td>
    <td align="center" width="105"><img src="public/planets/pluto.svg" width="72" height="72" alt=""><br><b>冥王星</b><br>−229°C</td>
    <td align="center" width="105"><img src="public/planets/haumea.svg" width="72" height="72" alt=""><br><b>妊神星</b><br>−223°C</td>
    <td align="center" width="105"><img src="public/planets/makemake.svg" width="72" height="72" alt=""><br><b>鳥神星</b><br>−241°C</td>
    <td align="center" width="105"><img src="public/planets/eris.svg" width="72" height="72" alt=""><br><b>鬩神星</b><br>−231°C</td>
  </tr>
</table>

### 系外行星

<table align="center">
  <tr>
    <td align="center" width="105"><img src="public/planets/proxima-centauri-b.svg" width="72" height="72" alt=""><br><b>比鄰星 b</b><br>−55°C<br><sub>4.2 光年外</sub></td>
    <td align="center" width="105"><img src="public/planets/trappist-1-e.svg" width="72" height="72" alt=""><br><b>TRAPPIST-1 e</b><br>−23°C<br><sub>41 光年外</sub></td>
    <td align="center" width="105"><img src="public/planets/55-cancri-e.svg" width="72" height="72" alt=""><br><b>55 Cancri e</b><br>1685°C<br><sub>41 光年外</sub></td>
    <td align="center" width="105"><img src="public/planets/gj-1214-b.svg" width="72" height="72" alt=""><br><b>GJ 1214 b</b><br>294°C<br><sub>48 光年外</sub></td>
    <td align="center" width="105"><img src="public/planets/51-pegasi-b.svg" width="72" height="72" alt=""><br><b>51 Pegasi b</b><br>1056°C<br><sub>50 光年外</sub></td>
    <td align="center" width="105"><img src="public/planets/hd-189733-b.svg" width="72" height="72" alt=""><br><b>HD 189733 b</b><br>936°C<br><sub>64 光年外</sub></td>
    <td align="center" width="105"><img src="public/planets/k2-18-b.svg" width="72" height="72" alt=""><br><b>K2-18 b</b><br>11°C<br><sub>124 光年外</sub></td>
    <td align="center" width="105"><img src="public/planets/hd-209458-b.svg" width="72" height="72" alt=""><br><b>HD 209458 b</b><br>1186°C<br><sub>158 光年外</sub></td>
  </tr>
  <tr>
    <td align="center" width="105"><img src="public/planets/kepler-16-b.svg" width="72" height="72" alt=""><br><b>Kepler-16 b</b><br>−67°C<br><sub>245 光年外</sub></td>
    <td align="center" width="105"><img src="public/planets/kepler-186-f.svg" width="72" height="72" alt=""><br><b>Kepler-186 f</b><br>−96°C<br><sub>579 光年外</sub></td>
    <td align="center" width="105"><img src="public/planets/wasp-76-b.svg" width="72" height="72" alt=""><br><b>WASP-76 b</b><br>1955°C<br><sub>634 光年外</sub></td>
    <td align="center" width="105"><img src="public/planets/kepler-22-b.svg" width="72" height="72" alt=""><br><b>Kepler-22 b</b><br>6°C<br><sub>635 光年外</sub></td>
    <td align="center" width="105"><img src="public/planets/kelt-9-b.svg" width="72" height="72" alt=""><br><b>KELT-9 b</b><br>3648°C<br><sub>667 光年外</sub></td>
    <td align="center" width="105"><img src="public/planets/wasp-39-b.svg" width="72" height="72" alt=""><br><b>WASP-39 b</b><br>893°C<br><sub>698 光年外</sub></td>
    <td align="center" width="105"><img src="public/planets/wasp-12-b.svg" width="72" height="72" alt=""><br><b>WASP-12 b</b><br>2328°C<br><sub>1,394 光年外</sub></td>
    <td align="center" width="105"><img src="public/planets/kepler-452-b.svg" width="72" height="72" alt=""><br><b>Kepler-452 b</b><br>−8°C<br><sub>1,800 光年外</sub></td>
  </tr>
</table>

<p align="center"><sub>太陽系為平均溫度，太陽為表面溫度；系外行星為平衡溫度，依恆星照射推算，不含大氣影響</sub></p>

## 使用 Docker 執行

1. 將 `.env.example` 複製為 `.env`，填入 `NUXT_SOLAR_SYSTEM_TOKEN`（[申請 Token](https://api.le-systeme-solaire.net/generatekey.html)）。未填寫時會使用內建的科學基準數據。
2. 執行 `docker compose up -d --build`。
3. 開啟 <http://localhost:3003>。要更換連接埠，請在 `.env` 加上 `APP_PORT`。

容器名稱為 `alien-weather-container`，可用 `docker logs alien-weather-container` 查看網站與每日抓取的紀錄。

## 本機開發

需要 `Node.js 24.11+`、`pnpm`、`curl` 與 `jq`。

```bash
pnpm install
pnpm fetch:weather   # 抓取當日資料到 .data/weather
pnpm dev             # http://localhost:3000
pnpm lint
pnpm typecheck
```

## 每日資料更新

| 資料 | 來源 |
| --- | --- |
| 太陽活動 | [NASA DONKI](https://ccmc.gsfc.nasa.gov/tools/DONKI/) |
| 太陽系天體的溫度、重力、自轉 | [Solar System OpenData](https://api.le-systeme-solaire.net/) |
| 系外行星的溫度、重力、公轉、距離 | [NASA Exoplanet Archive](https://exoplanetarchive.ipac.caltech.edu/) |
| 每日天氣與高低溫 | 以平均溫度推算的模擬結果 |

- 容器內的排程（`docker/crontab`）每天 `UTC+8 6:00 執行` `scripts/fetch-weather.sh`，將結果存成 `weather-data` volume 裡的 `<日期>.json`，每天一份。
- 7:00 到 9:00 會再各執行一次，只補抓失敗的來源；已更新的來源會略過，不會重複使用 Token。
- 容器啟動時也會檢查一次，只有資料過期時才抓取。
- 網站只讀取最新一份檔案，訪客不會觸發外部 API。某個來源抓取失敗時，沿用前一份檔案中的資料。
- 網站的日期同樣在 6:00 換日。
