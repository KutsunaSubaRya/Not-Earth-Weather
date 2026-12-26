<div align="center">

<img src="public/favicon.svg" width="120" alt="SolarWeather icon">

# SolarWeather

[繁體中文](README.md) | **English**

A weather site inspired by the iOS Weather app, covering the Sun, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune, Pluto, the Moon, Titan and Europa.

[![CI/CD](https://img.shields.io/github/actions/workflow/status/KutsunaSubaRya/Not-Earth-Weather/cd.yaml?branch=main&style=flat-square&label=CI%2FCD)](https://github.com/KutsunaSubaRya/Not-Earth-Weather/actions/workflows/cd.yaml)
[![Test coverage](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FKutsunaSubaRya%2FNot-Earth-Weather%2Fbadges%2Fcoverage-summary.json&query=%24.total.lines.pct&suffix=%25&style=flat-square&label=coverage&color=2ea44f)](https://github.com/KutsunaSubaRya/Not-Earth-Weather/actions/workflows/cd.yaml)
[![Stars](https://img.shields.io/github/stars/KutsunaSubaRya/Not-Earth-Weather?style=flat-square&color=f5b301)](https://github.com/KutsunaSubaRya/Not-Earth-Weather/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/KutsunaSubaRya/Not-Earth-Weather?style=flat-square)](https://github.com/KutsunaSubaRya/Not-Earth-Weather/commits/main)
[![License](https://img.shields.io/github/license/KutsunaSubaRya/Not-Earth-Weather?style=flat-square)](LICENSE)

[Worlds](#worlds) · [Run with Docker](#run-with-docker) · [Local development](#local-development) · [Daily data updates](#daily-data-updates)

<p><img src="docs/images/desktop.webp" alt="Desktop view: the forecast for Saturn"></p>
<p><img src="docs/images/mobile.webp" alt="Mobile view: the Sun, Mars, Neptune and Pluto"></p>

<sub>The site interface is in Traditional Chinese.</sub>

</div>

## Worlds

<table align="center">
  <tr>
    <td align="center" width="140"><img src="public/planets/sun.svg" width="72" height="72" alt=""><br><b>Sun</b><br>5505°C</td>
    <td align="center" width="140"><img src="public/planets/mercury.svg" width="72" height="72" alt=""><br><b>Mercury</b><br>167°C</td>
    <td align="center" width="140"><img src="public/planets/venus.svg" width="72" height="72" alt=""><br><b>Venus</b><br>464°C</td>
    <td align="center" width="140"><img src="public/planets/moon.svg" width="72" height="72" alt=""><br><b>Moon</b><br>−20°C</td>
    <td align="center" width="140"><img src="public/planets/mars.svg" width="72" height="72" alt=""><br><b>Mars</b><br>−63°C</td>
    <td align="center" width="140"><img src="public/planets/jupiter.svg" width="72" height="72" alt=""><br><b>Jupiter</b><br>−108°C</td>
  </tr>
  <tr>
    <td align="center" width="140"><img src="public/planets/europa.svg" width="72" height="72" alt=""><br><b>Europa</b><br>−171°C</td>
    <td align="center" width="140"><img src="public/planets/saturn.svg" width="72" height="72" alt=""><br><b>Saturn</b><br>−139°C</td>
    <td align="center" width="140"><img src="public/planets/titan.svg" width="72" height="72" alt=""><br><b>Titan</b><br>−179°C</td>
    <td align="center" width="140"><img src="public/planets/uranus.svg" width="72" height="72" alt=""><br><b>Uranus</b><br>−197°C</td>
    <td align="center" width="140"><img src="public/planets/neptune.svg" width="72" height="72" alt=""><br><b>Neptune</b><br>−218°C</td>
    <td align="center" width="140"><img src="public/planets/pluto.svg" width="72" height="72" alt=""><br><b>Pluto</b><br>−229°C</td>
  </tr>
</table>

<p align="center"><sub>Average temperatures; the Sun's is its surface temperature</sub></p>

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
| Temperature, gravity, rotation | [Solar System OpenData](https://api.le-systeme-solaire.net/) |
| Daily conditions, highs and lows | Simulated from average temperatures |

- A scheduled job in the container (`docker/crontab`) runs `scripts/fetch-weather.sh` every day at 6:00 (UTC+8) and saves the result as `<date>.json` in the `weather-data` volume, one file per day.
- The job runs again hourly from 7:00 to 9:00 to retry any source that failed. Sources that are already up to date are skipped, so the token is not used again.
- The container also checks on startup and fetches only if the data is out of date.
- The site reads only the latest file, so visitors never trigger external API requests. If a source fails, its data is carried over from the previous file.
- The date shown on the site also changes at 6:00.
