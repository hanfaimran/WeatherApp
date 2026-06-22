// utils/api.js
// Thin wrapper around fetch for talking to our Express backend.
// All API calls go through here — if the base URL ever changes, we only update one place.
// The API key lives on the backend; we never touch it here.

const BASE_URL = import.meta.env.VITE_API_URL || '';

/**
 * Fetch current weather for a city.
 * Throws an Error with a user-readable message if something goes wrong.
 */
export async function fetchWeather(city) {
  const res = await fetch(`${BASE_URL}/api/weather?city=${encodeURIComponent(city)}`);
  const json = await res.json();

  if (!res.ok || !json.success) {
    throw new Error(json.message || 'Failed to fetch weather.');
  }

  return json.data;
}

/**
 * Fetch 5-day forecast for a city.
 */
export async function fetchForecast(city) {
  const res = await fetch(`${BASE_URL}/api/forecast?city=${encodeURIComponent(city)}`);
  const json = await res.json();

  if (!res.ok || !json.success) {
    throw new Error(json.message || 'Failed to fetch forecast.');
  }

  return json.data;
}
