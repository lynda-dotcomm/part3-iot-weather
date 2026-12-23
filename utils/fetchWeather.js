const axios = require("axios");

async function fetchWeather() {
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=36.75&longitude=3.06&current_weather=true&hourly=relativehumidity_2m";
  const { data } = await axios.get(url);
  const temperature = data.current_weather?.temperature;
  const humidities = data.hourly?.relativehumidity_2m || [];
  const times = data.hourly?.time || [];
  const currentTime = data.current_weather?.time;
  let humidity = humidities[humidities.length - 1] ?? 0;

  if (currentTime && times.length) {
    const idx = times.findIndex((t) => t.startsWith(currentTime.slice(0, 13)));
    if (idx !== -1 && humidities[idx] !== undefined) humidity = humidities[idx];
  }

  return { temperature, humidity, timestamp: new Date() };
}

module.exports = fetchWeather;