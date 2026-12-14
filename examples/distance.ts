// Sea distance and ETA, POST with a JSON body (TypeScript, Node.js 18+).
// Usage: SEAETA_API_KEY=seaeta_live_... npx tsx distance.ts
export {};

interface DistanceResponse {
  object: "distance";
  request_id: string;
  livemode: boolean;
  origin: { locode: string | null; name: string | null; lat: number; lon: number };
  destination: { locode: string | null; name: string | null; lat: number; lon: number };
  distance_nm: number;
  speed_knots: number | null;
  duration_hours: number | null;
  departure_time: string | null;
  eta: string | null;
  avoid: ("suez" | "panama")[];
  passages: string[];
  route: { type: "Feature"; geometry: { type: "LineString" | "MultiLineString"; coordinates: unknown } };
}

interface ErrorResponse {
  error: { code: string; message: string; param?: string; request_id: string };
}

const apiKey = process.env.SEAETA_API_KEY;
if (!apiKey) throw new Error("Set SEAETA_API_KEY to your SeaETA API key");

const res = await fetch("https://api.seaeta.com/v1/distance", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  body: JSON.stringify({
    origin: "NLRTM",
    destination: { lat: 1.264, lon: 103.84 }, // Singapore
    speed_knots: 14,
    departure_time: "2027-01-15T08:00:00Z",
    avoid: ["suez"],
  }),
});

const data = (await res.json()) as DistanceResponse | ErrorResponse;
if (!res.ok || "error" in data) {
  const e = (data as ErrorResponse).error;
  throw new Error(`HTTP ${res.status}: ${e.code} - ${e.message}`);
}

console.log(`${data.distance_nm} nm via ${data.passages.join(", ") || "no named passages"}; ETA ${data.eta}`);
