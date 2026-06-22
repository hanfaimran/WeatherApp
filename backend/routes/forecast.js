// routes/forecast.js
// Handles GET /api/forecast?city=cityName
// OWM's free forecast endpoint returns data in 3-hour intervals for 5 days (40 entries).
// We reduce that to one entry per day by picking the noon reading for each date.

const express = require('express');
const axios = require('axios');
const cache = require('../utils/cache');

const router = express.Router();

const OWM_FORECAST_BASE = 'https://api.openweathermap.org/data/2.5/forecast';

router.get('/', async (req, res) => {
  const { city } = req.query;

  if (!city || city.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Please provide a city name.',
    });
  }

  const cityKey = city.trim().toLowerCase();
  const cached = cache.get(`forecast:${cityKey}`);
  if (cached) {
    console.log(`[cache hit] forecast for "${cityKey}"`);
    return res.json({ success: true, cached: true, data: cached });
  }

  try {
    const response = await axios.get(OWM_FORECAST_BASE, {
      params: {
        q: city.trim(),
        appid: process.env.OPENWEATHER_API_KEY,
        units: 'metric',
      },
    });

    const raw = response.data;

    // OWM gives us entries every 3 hours. We want one summary per day.
    // Strategy: group by date string, then pick the entry closest to 12:00.
    const byDate = {};

    for (const entry of raw.list) {
      // dt_txt looks like "2024-01-15 12:00:00"
      const date = entry.dt_txt.split(' ')[0];
      const hour = parseInt(entry.dt_txt.split(' ')[1].split(':')[0], 10);

      if (!byDate[date]) {
        byDate[date] = entry;
      } else {
        // Replace if this entry is closer to noon than the current one
        const currentHour = parseInt(byDate[date].dt_txt.split(' ')[1].split(':')[0], 10);
        if (Math.abs(hour - 12) < Math.abs(currentHour - 12)) {
          byDate[date] = entry;
        }
      }
    }

    // Convert to array, skip today (index 0) since we show that in the main card, take next 5 days
    const dailyEntries = Object.values(byDate).slice(1, 6);

    const data = dailyEntries.map((entry) => ({
      date: entry.dt_txt.split(' ')[0],
      temperature: Math.round(entry.main.temp),
      description: entry.weather[0].description,
      icon: entry.weather[0].icon,
    }));

    cache.set(`forecast:${cityKey}`, data);

    return res.json({ success: true, cached: false, data });
  } catch (err) {
    if (err.response) {
      const status = err.response.status;

      if (status === 404) {
        return res.status(404).json({ success: false, message: 'City not found.' });
      }

      return res.status(status).json({ success: false, message: 'OpenWeatherMap returned an error.' });
    }

    console.error('[forecast route] network error:', err.message);
    return res.status(503).json({ success: false, message: 'Could not reach the weather service. Try again later.' });
  }
});

module.exports = router;
