// components/LoadingSpinner.jsx
// Simple animated spinner shown while API calls are in flight.
// The animation is pure CSS so no extra library needed.

function LoadingSpinner() {
  return (
    <div className="loading-wrapper" role="status" aria-label="Loading weather data">
      <div className="spinner" />
      <p className="loading-text">Fetching weather data...</p>
    </div>
  );
}

export default LoadingSpinner;
