# SeaETA Sea Distance & ETA API

[![OpenAPI 3.1](https://img.shields.io/badge/OpenAPI-3.1-6BA539?logo=openapiinitiative&logoColor=white)](openapi.yaml)
[![Postman collection](https://img.shields.io/badge/Postman-collection-FF6C37?logo=postman&logoColor=white)](seaeta.postman_collection.json)
[![Docs](https://img.shields.io/badge/docs-seaeta.com%2Fdevelopers%2Fdocs-0A66C2)](https://www.seaeta.com/developers/docs)
[![License: MIT](https://img.shields.io/badge/examples%20license-MIT-blue.svg)](LICENSE)

Official API description, Postman collection and examples for the **SeaETA API**: **sea distance in nautical miles**, the **sea route as GeoJSON** and an **estimated time of arrival (ETA)** between two seaports or positions.

SeaETA routes over real shipping lanes (Eurostat SeaRoute MARNET), so the distance reflects how ships actually sail. You can add an average speed and departure time to get the sailing duration and ETA, and avoid the Suez Canal, the Panama Canal, or both.

- Website: https://www.seaeta.com
- Documentation: https://www.seaeta.com/developers/docs
- Get an API key and subscribe: https://www.seaeta.com/developers
- Contact: post@seaeta.com

## Contents

| File | Description |
| --- | --- |
| [`openapi.yaml`](openapi.yaml) | OpenAPI 3.1 description |
| [`seaeta.postman_collection.json`](seaeta.postman_collection.json) | Postman collection (v2.1) with saved example responses |
| [`examples/`](examples/) | curl, Python, JavaScript and TypeScript examples |

## Quickstart

**Base URL:** `https://api.seaeta.com`

**Authentication:** send your secret API key as a Bearer token:

```
Authorization: Bearer seaeta_live_...
```

Keys are created at https://www.seaeta.com/developers. `seaeta_test_` keys are for development and `seaeta_live_` keys for production; both return the same results. Call the API from your server only: keys are secret and the API sends no CORS headers.

`GET /v1/health` needs no key and returns `{"status":"ok"}`.

### curl

```bash
export SEAETA_API_KEY="seaeta_live_..."

curl -G "https://api.seaeta.com/v1/distance" \
  --data-urlencode "origin=NLRTM" \
  --data-urlencode "destination=SGSIN" \
  --data-urlencode "speed_knots=14" \
  --data-urlencode "departure_time=2027-01-15T08:00:00Z" \
  -H "Authorization: Bearer $SEAETA_API_KEY"
```

POST with a JSON body (Rotterdam to Singapore, avoiding the Suez Canal):

```bash
curl https://api.seaeta.com/v1/distance \
  -H "Authorization: Bearer $SEAETA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "origin": "NLRTM",
    "destination": { "lat": 1.264, "lon": 103.84 },
    "speed_knots": 14,
    "departure_time": "2027-01-15T08:00:00Z",
    "avoid": ["suez"]
  }'
```

### Python

See [`examples/distance.py`](examples/distance.py) (standard library only):

```bash
SEAETA_API_KEY="seaeta_live_..." python3 examples/distance.py
```

### JavaScript (Node.js 18+)

See [`examples/distance.mjs`](examples/distance.mjs):

```bash
SEAETA_API_KEY="seaeta_live_..." node examples/distance.mjs
```

### TypeScript

See [`examples/distance.ts`](examples/distance.ts):

```bash
SEAETA_API_KEY="seaeta_live_..." npx tsx examples/distance.ts
```

### Postman

Import [`seaeta.postman_collection.json`](seaeta.postman_collection.json), then set the collection variable `seaeta_api_key` to your key.

## Parameters (`/v1/distance`)

| Parameter | Required | Description |
| --- | --- | --- |
| `origin` | Yes | UN/LOCODE such as `NLRTM`, or a position `latitude,longitude` (in JSON also `{"lat": ..., "lon": ...}` or `{"locode": "..."}`). |
| `destination` | Yes | Same formats as `origin`. |
| `speed_knots` | No | Average speed in knots, above 0 and at most 80. Needed for `duration_hours` and `eta`. |
| `departure_time` | No | ISO 8601 date-time with offset, or a date (00:00 UTC). Needs `speed_knots`. |
| `avoid` | No | `suez`, `panama`, or both. |

## Example response (abridged)

```json
{
  "object": "distance",
  "origin": { "locode": "NLRTM", "name": "Rotterdam", "country": "NL", "lat": 51.885, "lon": 4.2867, "sea_access_nm": null },
  "destination": { "locode": "SGSIN", "name": "Singapore", "country": "SG", "lat": 1.2656, "lon": 103.835, "sea_access_nm": null },
  "distance_nm": 8356,
  "speed_knots": 14,
  "duration_hours": 596.86,
  "departure_time": "2027-01-15T08:00:00.000Z",
  "eta": "2027-02-09T04:51:25.714Z",
  "avoid": [],
  "passages": ["dover", "gibraltar", "suez", "babelmandeb", "malacca"],
  "route": { "type": "Feature", "properties": {}, "geometry": { "type": "LineString", "coordinates": [[4.2867, 51.885], "..."] } }
}
```

## Pricing (USD, excl. VAT)

A paid subscription is required; there is no free API tier.

| Plan | Price | Calls a month | Beyond the quota | Requests a minute |
| --- | --- | --- | --- | --- |
| Starter | $49/month or $490/year | 2,000 | $0.03 per call | 60 |
| Business | $199/month or $1,990/year | 10,000 | $0.02 per call | 120 |
| Enterprise | From $799/month | Agreed | Agreed | 300 or as agreed |

Subscribe at https://www.seaeta.com/developers. For Enterprise, write to post@seaeta.com.

## Disclaimer

Approximate sea route for estimation and planning only. Not for navigation.

## License

The example code in this repository is released under the [MIT License](LICENSE). Use of the SeaETA API is subject to SeaETA's terms.
