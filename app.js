import process from "node:process";
import "dotenv/config";
import express from "express";
import path from "node:path";

const app = express();
const PORT = process.env.PORT || 3001;
const API_KEY = process.env.TMDB_API_KEY;

const dist = path.resolve("dist");

const allowedPaths =
  /^\/(trending\/all\/week|discover\/(movie|tv)|movie\/(popular|top_rated|now_playing|upcoming)|tv\/(popular|top_rated|airing_today|on_the_air)|search\/(multi|movie|tv)|(movie|tv)\/\d+\/videos)$/;

let windowStart = Date.now();
let requestCount = 0;

app.use("/api/tmdb", async (req, res) => {
  if (req.method !== "GET" || !allowedPaths.test(req.path)) {
    return res.sendStatus(404);
  }

  if (Date.now() - windowStart >= 60000) {
    windowStart = Date.now();
    requestCount = 0;
  }

  if (++requestCount > 240) {
    return res.status(429).json({ error: "Too many requests" });
  }

  if (!API_KEY) {
    return res.status(503).json({ error: "Service unavailable" });
  }

  try {
    const url = new URL(`https://api.themoviedb.org/3${req.path}`);

    for (const name of [
      "query",
      "page",
      "with_genres",
      "with_networks",
      "with_original_language",
      "sort_by",
    ]) {
      const value = req.query[name];

      if (typeof value === "string" && value.length <= 200) {
        url.searchParams.set(name, value);
      }
    }

    url.searchParams.set("api_key", API_KEY);
    url.searchParams.set("language", "en-US");
    url.searchParams.set("include_adult", "false");

    const response = await fetch(url, {
      redirect: "error",
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return res.status(502).json({ error: "TMDB request failed" });
    }

    res.json(await response.json());
  } catch {
    res.status(502).json({ error: "Could not load movie data" });
  }
});

app.use("/api", (req, res) => res.sendStatus(404));
app.use(express.static(dist));

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(dist, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
