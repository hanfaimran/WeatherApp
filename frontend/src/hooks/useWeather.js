// hooks/useWeather.js
// Custom hook that encapsulates all data-fetching logic.
// Keeping this separate from components means the components stay focused on rendering,
// and we can test the fetching logic independently.

import { useState, useCallback } from 'react';
import { fetchWeather, fetchForecast } from '../utils/api';

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // useCallback so this function reference stays stable — avoids unnecessary re-renders
  // if a parent passes it down as a prop
  const search = useCallback(async (city) => {
    if (!city.trim()) return;

    setLoading(true);
    setError(null);
    setWeather(null);
    setForecast(null);

    try {
      // Fire both requests in parallel — no point waiting for weather before forecast
      const [weatherData, forecastData] = await Promise.all([
        fetchWeather(city),
        fetchForecast(city),
      ]);

      setWeather(weatherData);
      setForecast(forecastData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  return { weather, forecast, loading, error, search };
}
