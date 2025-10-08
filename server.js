const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/proclubs", async (req, res) => {
  const url = "https://proclubs.ea.com/api/fc/clubs/matches?matchtype=friendlymatch&platform=common-gen5&clubids=13488";

  try {
    const response = await axios.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        "Accept": "application/json",
        "Accept-Language": "en-US,en;q=0.9",
        "Referer": "https://www.ea.com/",
        "Origin": "https://www.ea.com"
      },
      timeout: 60000 // 60 seconds
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch data from EA",
      details: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Axios proxy running on port ${PORT}`);
});
