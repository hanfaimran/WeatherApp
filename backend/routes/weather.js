// routes/weather.js
// Handles GET /api/weather?city=cityName
// Fetches current weather from OpenWeatherMap and returns a trimmed response.

const express = require('express');
const axios = require('axios');
const cache = require('../utils/cache');

const router = express.Router();

// OpenWeatherMap base URL — metric units so we get Celsius
const OWM_BASE = 'https://api.openweathermap.org/data/2.5/weather';

router.get('/', async (req, res) => {
  const { city } = req.query;

  // Validate the query param before doing anything
  if (!city || city.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Please provide a city name.',
    });
  }

  const cityKey = city.trim().toLowerCase();

  // Check cache first — skip the API call if we have fresh data
  const cached = cache.get(`weather:${cityKey}`);
  if (cached) {
    console.log(`[cache hit] weather for "${cityKey}"`);
    return res.json({ success: true, cached: true, data: cached });
  }

  try {
    const response = await axios.get(OWM_BASE, {
      params: {
        q: city.trim(),
        appid: process.env.OPENWEATHER_API_KEY,
        units: 'metric',
      },
    });

    const raw = response.data;

    // Pull out only what the frontend actually needs.
    // Sending the whole OWM payload would expose unnecessary fields and bloat the response.
    const data = {
      city: raw.name,
      country: raw.sys.country,
      temperature: Math.round(raw.main.temp),
      feelsLike: Math.round(raw.main.feels_like),
      humidity: raw.main.humidity,
      windSpeed: raw.wind.speed,
      description: raw.weather[0].description,
      icon: raw.weather[0].icon,
      // Unix timestamp → JS date, then ISO string so the frontend can format it
      datetime: new Date(raw.dt * 1000).toISOString(),
    };

    cache.set(`weather:${cityKey}`, data);

    return res.json({ success: true, cached: false, data });
  } catch (err) {
    // Axios wraps HTTP errors in err.response
    if (err.response) {
      const status = err.response.status;

      if (status === 404) {
        return res.status(404).json({ success: false, message: 'City not found. Check the spelling and try again.' });
      }

      if (status === 401) {
        return res.status(500).json({ success: false, message: 'Invalid API key. Contact the site admin.' });
      }

      return res.status(status).json({ success: false, message: 'OpenWeatherMap returned an error.' });
    }

    // Network-level error (DNS, timeout, etc.)
    console.error('[weather route] network error:', err.message);
    return res.status(503).json({ success: false, message: 'Could not reach the weather service. Try again later.' });
  }
});

module.exports = router;
