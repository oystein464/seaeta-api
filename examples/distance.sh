#!/usr/bin/env sh
# Sea distance and ETA from Rotterdam (NLRTM) to Singapore (SGSIN).
# Usage: SEAETA_API_KEY=seaeta_live_... ./distance.sh
set -eu
: "${SEAETA_API_KEY:?Set SEAETA_API_KEY to your SeaETA API key}"

curl -sS -G "https://api.seaeta.com/v1/distance" \
  --data-urlencode "origin=NLRTM" \
  --data-urlencode "destination=SGSIN" \
  --data-urlencode "speed_knots=14" \
  --data-urlencode "departure_time=2027-01-15T08:00:00Z" \
  -H "Authorization: Bearer ${SEAETA_API_KEY}" \
  -H "Accept: application/json"
echo
