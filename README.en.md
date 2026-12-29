<div align="center">

<img src="public/favicon.svg" width="120" alt="SolarWeather icon">

# SolarWeather

[繁體中文](README.md) | **English**

A weather site inspired by the iOS Weather app, covering 16 solar system worlds and 16 exoplanets, from the Sun and Pluto to Kepler-452 b, 1,799 light-years away. Everywhere but Earth.

[![CI/CD](https://img.shields.io/github/actions/workflow/status/KutsunaSubaRya/Not-Earth-Weather/cd.yaml?branch=main&style=flat-square&label=CI%2FCD)](https://github.com/KutsunaSubaRya/Not-Earth-Weather/actions/workflows/cd.yaml)
[![Test coverage](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FKutsunaSubaRya%2FNot-Earth-Weather%2Fbadges%2Fcoverage-summary.json&query=%24.total.lines.pct&suffix=%25&style=flat-square&label=coverage&color=2ea44f)](https://github.com/KutsunaSubaRya/Not-Earth-Weather/actions/workflows/cd.yaml)
[![Stars](https://img.shields.io/github/stars/KutsunaSubaRya/Not-Earth-Weather?style=flat-square&color=f5b301)](https://github.com/KutsunaSubaRya/Not-Earth-Weather/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/KutsunaSubaRya/Not-Earth-Weather?style=flat-square)](https://github.com/KutsunaSubaRya/Not-Earth-Weather/commits/main)
[![License](https://img.shields.io/github/license/KutsunaSubaRya/Not-Earth-Weather?style=flat-square)](LICENSE)

[**Live site**](https://alien-weather.subarya.me) · [Worlds](#worlds) · [Run with Docker](#run-with-docker) · [Local development](#local-development) · [Daily data updates](#daily-data-updates)

<p><img src="docs/images/desktop.webp" alt="Desktop view: the forecast for Saturn"></p>
<p><img src="docs/images/mobile.webp" alt="Mobile view: the Sun, Haumea, HD 189733 b and Pluto"></p>

<sub>The site interface is in Traditional Chinese.</sub>

</div>

## Worlds

### The solar system

<table align="center">
  <tr>
    <td align="center" width="105"><img src="public/planets/sun.svg" width="72" height="72" alt=""><br><b>Sun</b><br>5505°C</td>
    <td align="center" width="105"><img src="public/planets/mercury.svg" width="72" height="72" alt=""><br><b>Mercury</b><br>167°C</td>
    <td align="center" width="105"><img src="public/planets/venus.svg" width="72" height="72" alt=""><br><b>Venus</b><br>464°C</td>
    <td align="center" width="105"><img src="public/planets/moon.svg" width="72" height="72" alt=""><br><b>Moon</b><br>−20°C</td>
    <td align="center" width="105"><img src="public/planets/mars.svg" width="72" height="72" alt=""><br><b>Mars</b><br>−63°C</td>
    <td align="center" width="105"><img src="public/planets/ceres.svg" width="72" height="72" alt=""><br><b>Ceres</b><br>−105°C</td>
    <td align="center" width="105"><img src="public/planets/jupiter.svg" width="72" height="72" alt=""><br><b>Jupiter</b><br>−108°C</td>
    <td align="center" width="105"><img src="public/planets/europa.svg" width="72" height="72" alt=""><br><b>Europa</b><br>−171°C</td>
  </tr>
  <tr>
    <td align="center" width="105"><img src="public/planets/saturn.svg" width="72" height="72" alt=""><br><b>Saturn</b><br>−139°C</td>
    <td align="center" width="105"><img src="public/planets/titan.svg" width="72" height="72" alt=""><br><b>Titan</b><br>−179°C</td>
    <td align="center" width="105"><img src="public/planets/uranus.svg" width="72" height="72" alt=""><br><b>Uranus</b><br>−197°C</td>
    <td align="center" width="105"><img src="public/planets/neptune.svg" width="72" height="72" alt=""><br><b>Neptune</b><br>−218°C</td>
    <td align="center" width="105"><img src="public/planets/pluto.svg" width="72" height="72" alt=""><br><b>Pluto</b><br>−229°C</td>
    <td align="center" width="105"><img src="public/planets/haumea.svg" width="72" height="72" alt=""><br><b>Haumea</b><br>−223°C</td>
    <td align="center" width="105"><img src="public/planets/makemake.svg" width="72" height="72" alt=""><br><b>Makemake</b><br>−241°C</td>
    <td align="center" width="105"><img src="public/planets/eris.svg" width="72" height="72" alt=""><br><b>Eris</b><br>−231°C</td>
  </tr>
</table>

### Exoplanets

<table align="center">
  <tr>
    <td align="center" width="105"><img src="public/planets/proxima-centauri-b.svg" width="72" height="72" alt=""><br><b>Proxima Centauri b</b><br>−55°C<br><sub>4.2 light-years</sub></td>
    <td align="center" width="105"><img src="public/planets/trappist-1-e.svg" width="72" height="72" alt=""><br><b>TRAPPIST-1 e</b><br>−23°C<br><sub>41 light-years</sub></td>
    <td align="center" width="105"><img src="public/planets/55-cancri-e.svg" width="72" height="72" alt=""><br><b>55 Cancri e</b><br>1685°C<br><sub>41 light-years</sub></td>
    <td align="center" width="105"><img src="public/planets/gj-1214-b.svg" width="72" height="72" alt=""><br><b>GJ 1214 b</b><br>294°C<br><sub>48 light-years</sub></td>
    <td align="center" width="105"><img src="public/planets/51-pegasi-b.svg" width="72" height="72" alt=""><br><b>51 Pegasi b</b><br>1056°C<br><sub>50 light-years</sub></td>
    <td align="center" width="105"><img src="public/planets/hd-189733-b.svg" width="72" height="72" alt=""><br><b>HD 189733 b</b><br>936°C<br><sub>64 light-years</sub></td>
    <td align="center" width="105"><img src="public/planets/k2-18-b.svg" width="72" height="72" alt=""><br><b>K2-18 b</b><br>11°C<br><sub>124 light-years</sub></td>
    <td align="center" width="105"><img src="public/planets/hd-209458-b.svg" width="72" height="72" alt=""><br><b>HD 209458 b</b><br>1186°C<br><sub>158 light-years</sub></td>
  </tr>
  <tr>
    <td align="center" width="105"><img src="public/planets/kepler-16-b.svg" width="72" height="72" alt=""><br><b>Kepler-16 b</b><br>−67°C<br><sub>245 light-years</sub></td>
    <td align="center" width="105"><img src="public/planets/kepler-186-f.svg" width="72" height="72" alt=""><br><b>Kepler-186 f</b><br>−96°C<br><sub>579 light-years</sub></td>
    <td align="center" width="105"><img src="public/planets/wasp-76-b.svg" width="72" height="72" alt=""><br><b>WASP-76 b</b><br>1955°C<br><sub>634 light-years</sub></td>
    <td align="center" width="105"><img src="public/planets/kepler-22-b.svg" width="72" height="72" alt=""><br><b>Kepler-22 b</b><br>6°C<br><sub>635 light-years</sub></td>
    <td align="center" width="105"><img src="public/planets/kelt-9-b.svg" width="72" height="72" alt=""><br><b>KELT-9 b</b><br>3648°C<br><sub>667 light-years</sub></td>
    <td align="center" width="105"><img src="public/planets/wasp-39-b.svg" width="72" height="72" alt=""><br><b>WASP-39 b</b><br>893°C<br><sub>698 light-years</sub></td>
    <td align="center" width="105"><img src="public/planets/wasp-12-b.svg" width="72" height="72" alt=""><br><b>WASP-12 b</b><br>2328°C<br><sub>1,394 light-years</sub></td>
    <td align="center" width="105"><img src="public/planets/kepler-452-b.svg" width="72" height="72" alt=""><br><b>Kepler-452 b</b><br>−8°C<br><sub>1,800 light-years</sub></td>
  </tr>
</table>

<p align="center"><sub>Average temperatures for the solar system (surface temperature for the Sun). Exoplanets show equilibrium temperature, which is modeled from starlight and ignores the atmosphere.</sub></p>

## Run with Docker

1. Copy `.env.example` to `.env` and set `NUXT_SOLAR_SYSTEM_TOKEN` ([get a token](https://api.le-systeme-solaire.net/generatekey.html)). Without it, the site uses built-in reference values.
2. Run `docker compose up -d --build`.
3. Open <http://localhost:3003>. To use a different port, set `APP_PORT` in `.env`.

The container is named `alien-weather-container`. Run `docker logs alien-weather-container` to see logs from the site and the daily fetch.

## Local development

Requires `Node.js 24.11+`, `pnpm`, `curl` and `jq`.

```bash
pnpm install
pnpm fetch:weather   # fetch today's data into .data/weather
pnpm dev             # http://localhost:3000
pnpm lint
pnpm typecheck
```

## Daily data updates

| Data | Source |
| --- | --- |
| Solar activity | [NASA DONKI](https://ccmc.gsfc.nasa.gov/tools/DONKI/) |
| Temperature, gravity and rotation of solar system worlds | [Solar System OpenData](https://api.le-systeme-solaire.net/) |
| Temperature, gravity, orbit and distance of exoplanets | [NASA Exoplanet Archive](https://exoplanetarchive.ipac.caltech.edu/) |
| Daily conditions, highs and lows | Simulated from average temperatures |

- A scheduled job in the container (`docker/crontab`) runs `scripts/fetch-weather.sh` every day at 6:00 (UTC+8) and saves the result as `<date>.json` in the `weather-data` volume, one file per day.
- The job runs again hourly from 7:00 to 9:00 to retry any source that failed. Sources that are already up to date are skipped, so the token is not used again.
- The container also checks on startup and fetches only if the data is out of date.
- The site reads only the latest file, so visitors never trigger external API requests. If a source fails, its data is carried over from the previous file.
- The date shown on the site also changes at 6:00.
