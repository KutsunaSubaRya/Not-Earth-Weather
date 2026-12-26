#!/bin/sh
set -eu

(/app/scripts/fetch-weather.sh &)
(supercronic /app/docker/crontab &)

exec node /app/.output/server/index.mjs
