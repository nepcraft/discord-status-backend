const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/status", async (req, res) => {
  // Example fake data (we will connect Discord later)
  res.json({
    players: "42/128",
    uptime: "3h 15m",
    status: "Online"
  });
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});