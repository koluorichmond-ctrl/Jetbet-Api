
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const API_KEY = process.env.FOOTBALL_API_KEY;
const BASE_URL = "https://api.football-data.org/v4";

app.get("/", (req, res) => {
  res.json({
    name: "JBET Football API",
    status: "running"
  });
});

app.get("/api/matches", async (req, res) => {
  try {
    const response = await fetch(
      `${BASE_URL}/matches`,
      {
        headers: { "X-Auth-Token": API_KEY }
      }
    );

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({ error: "Could not fetch matches" });
  }
});

app.get("/api/standings/:competition", async (req, res) => {
  try {
    const competition = req.params.competition;
    const response = await fetch(
      `${BASE_URL}/competitions/${competition}/standings`,
      {
        headers: { "X-Auth-Token": API_KEY }
      }
    );

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({ error: "Could not fetch standings" });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`JBET API running on port ${PORT}`);
});
