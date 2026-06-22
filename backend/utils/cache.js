// utils/cache.js
// Simple in-memory cache using a JS Map.
// Each entry stores the data + timestamp so we can expire it after TTL_MS.
// This avoids hitting OpenWeatherMap on every single request for the same city.

const cache = new Map();

// 10 minutes in milliseconds
const TTL_MS = 10 * 60 * 1000;

/**
 * Try to get a cached value for a given key.
 * Returns null if the key doesn't exist or the entry has expired.
 */
function get(key) {
  if (!cache.has(key)) return null;

  const { data, timestamp } = cache.get(key);
  const age = Date.now() - timestamp;

  if (age > TTL_MS) {
    // Stale entry — clean it up
    cache.delete(key);
    return null;
  }

  return data;
}

/**
 * Store a value under a key with the current timestamp.
 */
function set(key, data) {
  cache.set(key, {
    data,
    timestamp: Date.now(),
  });
}

/**
 * Useful for debugging — shows how many entries are currently cached.
 */
function size() {
  return cache.size;
}

module.exports = { get, set, size };
