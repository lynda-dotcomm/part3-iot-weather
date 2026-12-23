require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const readingRoutes = require("./routes/readingRoutes");
const fetchWeather = require("./utils/fetchWeather");
const Reading = require("./models/Reading");
const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/WeatherDB";
app.use(express.json());
app.use(express.static("public"));
app.use("/api", readingRoutes);
async function fetchAndStore() {
  try { const d = await fetchWeather(); await Reading.create(d); console.log("Periodic:", d.timestamp); }
  catch (e) { console.error("Periodic error:", e.message); }
}
mongoose.connect(MONGO_URI).then(() => {
  console.log("Connected to MongoDB");
  setInterval(fetchAndStore, 60 * 60 * 1000);
  app.listen(PORT, () => console.log("Server running on port " + PORT));
}).catch((e) => console.error("MongoDB error:", e));
