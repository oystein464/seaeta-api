// Sea distance and ETA from Rotterdam to Singapore with the SeaETA API (Node.js 18+).
// Usage: SEAETA_API_KEY=seaeta_live_... node distance.mjs
const apiKey = process.env.SEAETA_API_KEY;
if (!apiKey) {
  console.error("Set SEAETA_API_KEY to your SeaETA API key");
  process.exit(1);
}

const url = new URL("https://api.seaeta.com/v1/distance");
url.search = new URLSearchParams({
  origin: "NLRTM",
  destination: "SGSIN",
  speed_knots: "14",
  departure_time: "2027-01-15T08:00:00Z",
}).toString();

const res = await fetch(url, {
  headers: { Authorization: `Bearer ${apiKey}`, Accept: "application/json" },
});
const data = await res.json();

if (!res.ok) {
  console.error(`HTTP ${res.status}: ${data.error.code} - ${data.error.message}`);
  process.exit(1);
}

console.log(`${data.origin.name} -> ${data.destination.name}: ${data.distance_nm} nm, ${data.duration_hours} h, ETA ${data.eta}`);
console.log("Passages:", data.passages.join(", "));
