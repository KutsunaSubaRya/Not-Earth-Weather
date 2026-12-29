#!/bin/sh
set -eu

DATA_DIR="${WEATHER_DATA_DIR:-.data/weather}"
SOLAR_SYSTEM_URL='https://api.le-systeme-solaire.net/rest/bodies?data=id,avgTemp,gravity,sideralRotation'
EXOPLANET_URL='https://exoplanetarchive.ipac.caltech.edu/TAP/sync?format=json&query=select+pl_name,pl_eqt,pl_rade,pl_bmasse,pl_orbper,sy_dist+from+pscomppars+where+pl_name+in'
EXOPLANET_NAMES='(%27TRAPPIST-1+e%27,%2755+Cnc+e%27,%27HD+189733+b%27,%27K2-18+b%27,%27WASP-76+b%27,%27KELT-9+b%27,%27Proxima+Cen+b%27,%27GJ+1214+b%27,%2751+Peg+b%27,%27HD+209458+b%27,%27Kepler-16+b%27,%27Kepler-186+f%27,%27Kepler-22+b%27,%27WASP-39+b%27,%27WASP-12+b%27,%27Kepler-452+b%27)'
DONKI_URL='https://ccmc.gsfc.nasa.gov/DONKI-API/get'
SOLAR_WINDOW_DAYS=3
SECONDS_FROM_UPDATE_TIME_TO_UTC_MIDNIGHT=7200

BODIES_FILTER='.[0].bodies | arrays | map({ id, avgTemp, gravity, sideralRotation })'
EXOPLANETS_FILTER='.[0] | arrays | select(length > 0) | map({ pl_name, pl_eqt, pl_rade, pl_bmasse, pl_orbper, sy_dist })'
FLARES_FILTER='.[0] // [] | arrays | map({ classType })'
EJECTIONS_FILTER='.[0] // [] | arrays | map({ cmeAnalyses: (.cmeAnalyses // [] | map({ isMostAccurate, speed })) })'

mkdir -p "$DATA_DIR"
work_dir="$(mktemp -d "$DATA_DIR/.fetch.XXXXXX")"
trap 'rm -rf "$work_dir"' EXIT
trap 'exit 1' INT TERM

to_update_date() {
  jq --null-input --raw-output --argjson offset "$SECONDS_FROM_UPDATE_TIME_TO_UTC_MIDNIGHT" "$1 + \$offset | strftime(\"%Y-%m-%d\")"
}

find_latest_file() {
  find "$DATA_DIR" -maxdepth 1 -name '????-??-??.json' | sort | tail -n 1
}

is_fresh() {
  [ -f "$today_file" ] || return 1
  updated_at="$(jq ".$1.updatedAt // 0" "$today_file")"
  [ "$(to_update_date "$updated_at / 1000")" = "$today" ]
}

update_source() {
  name="$1"
  url="$2"
  data_filter="$3"

  if is_fresh "$name"; then
    echo "[weather] $name 已是最新"
    return 0
  fi

  latest_file="$(find_latest_file)"
  if curl --fail --silent --show-error --retry 3 --retry-delay 10 --max-time 60 --header @- --output "$work_dir/response" "$url" \
    && jq --slurp "$data_filter" "$work_dir/response" > "$work_dir/data" \
    && [ -s "$work_dir/data" ] \
    && jq --null-input --arg name "$name" --slurpfile data "$work_dir/data" \
      '(input? // {}) + { ($name): { updatedAt: (now * 1000 | floor), data: $data[0] } }' "${latest_file:-/dev/null}" > "$work_dir/snapshot"; then
    mv "$work_dir/snapshot" "$today_file"
    echo "[weather] $name 更新完成"
    return 0
  fi

  echo "[weather] $name 更新失敗，沿用先前資料" >&2
  return 1
}

update_bodies() {
  if [ -z "${NUXT_SOLAR_SYSTEM_TOKEN:-}" ]; then
    echo '[weather] 缺少 NUXT_SOLAR_SYSTEM_TOKEN，略過 bodies' >&2
    return 1
  fi
  printf 'Authorization: Bearer %s\n' "$NUXT_SOLAR_SYSTEM_TOKEN" | update_source bodies "$SOLAR_SYSTEM_URL" "$BODIES_FILTER"
}

update_public_source() {
  echo 'Accept: application/json' | update_source "$1" "$2" "$3"
}

today="$(to_update_date now)"
today_file="$DATA_DIR/$today.json"
solar_period="$(jq --null-input --raw-output --argjson days "$SOLAR_WINDOW_DAYS" \
  '"startDate=" + (now - $days * 86400 | strftime("%Y-%m-%d")) + "&endDate=" + (now | strftime("%Y-%m-%d"))')"
exit_code=0

update_bodies || exit_code=1
update_public_source exoplanets "$EXOPLANET_URL+$EXOPLANET_NAMES" "$EXOPLANETS_FILTER" || exit_code=1
update_public_source flares "$DONKI_URL/FLR?$solar_period" "$FLARES_FILTER" || exit_code=1
update_public_source ejections "$DONKI_URL/CME?$solar_period" "$EJECTIONS_FILTER" || exit_code=1

exit "$exit_code"
