const express = require("express");
const router = express.Router();
const Reading = require("../models/Reading");
const fetchWeather = require("../utils/fetchWeather");
router.post("/readings/fetch-now", async (req, res) => {
  try { const doc = await Reading.create(await fetchWeather()); res.status(201).json(doc); }
  catch (err) { res.status(500).json({ error: err.message }); }
});
router.get("/readings/current", async (req, res) => {
  try { res.json(await Reading.findOne().sort({ timestamp: -1 })); }
  catch (err) { res.status(500).json({ error: err.message }); }
});
router.get("/readings/last24", async (req, res) => {
  try {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
    res.json(await Reading.find({ timestamp: { $gte: since } }).sort({ timestamp: -1 }));
  } catch (err) { res.status(500).json({ error: err.message }); }
});
router.get("/readings", async (req, res) => {
  try { res.json(await Reading.find().sort({ timestamp: -1 })); }
  catch (err) { res.status(500).json({ error: err.message }); }
});
router.delete("/readings/:id", async (req, res) => {
  try {
    const deleted = await Reading.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not found" });
    res.json({ deleted: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});
module.exports = router;
