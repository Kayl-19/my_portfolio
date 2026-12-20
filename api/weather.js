module.exports = async (req, res) => {
  const key = process.env.OPENWEATHER_API_KEY;
  if (!key) return res.status(500).json({ error: "OPENWEATHER_API_KEY is not set" });

  const { type = "weather", q, lat, lon } = req.query;
  if (!["weather", "forecast"].includes(type)) return res.status(400).json({ error: "Invalid type" });

  const params = new URLSearchParams({ units: "metric", appid: key });
  if (q) params.set("q", q);
  else if (lat && lon) { params.set("lat", lat); params.set("lon", lon); }
  else return res.status(400).json({ error: "Provide q, or lat and lon" });

  try {
    const r = await fetch(`https://api.openweathermap.org/data/2.5/${type}?${params}`);
    res.status(r.status).json(await r.json());
  } catch {
    res.status(502).json({ error: "Weather service unreachable" });
  }
};
