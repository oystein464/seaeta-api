"""Sea distance and ETA from Rotterdam to Singapore with the SeaETA API (standard library only)."""
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

API_KEY = os.environ.get("SEAETA_API_KEY")
if not API_KEY:
    sys.exit("Set SEAETA_API_KEY to your SeaETA API key")

params = urllib.parse.urlencode({
    "origin": "NLRTM",
    "destination": "SGSIN",
    "speed_knots": 14,
    "departure_time": "2027-01-15T08:00:00Z",
})
req = urllib.request.Request(
    f"https://api.seaeta.com/v1/distance?{params}",
    headers={"Authorization": f"Bearer {API_KEY}", "Accept": "application/json"},
)

try:
    with urllib.request.urlopen(req, timeout=30) as res:
        data = json.load(res)
except urllib.error.HTTPError as err:
    body = json.load(err)
    sys.exit(f"HTTP {err.code}: {body['error']['code']} - {body['error']['message']}")

print(f"{data['origin']['name']} -> {data['destination']['name']}: "
      f"{data['distance_nm']} nm, {data['duration_hours']} h, ETA {data['eta']}")
print("Passages:", ", ".join(data["passages"]))
