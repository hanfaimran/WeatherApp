// utils/formatDate.js
// Small helpers so we don't scatter date formatting logic across components.

/**
 * Format an ISO datetime string into something readable.
 * e.g. "2024-01-15T12:00:00.000Z" → "Monday, 15 January 2024, 12:00"
 */
export function formatDatetime(isoString) {
  const date = new Date(isoString);
  return date.toLocaleString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Format a date string (YYYY-MM-DD) into a short label for forecast cards.
 * e.g. "2024-01-15" → "Mon 15 Jan"
 */
export function formatForecastDate(dateString) {
  const date = new Date(dateString + 'T12:00:00'); // noon avoids timezone edge cases
  return date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

/**
 * Capitalise the first letter of a weather description.
 * OWM returns things like "scattered clouds" — this gives "Scattered clouds".
 */
export function capitalise(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}
