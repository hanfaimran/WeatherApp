
import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastSection from './components/ForecastSection';
import ErrorMessage from './components/ErrorMessage';
import LoadingSpinner from './components/LoadingSpinner';
import { useWeather } from './hooks/useWeather';

function App() {
  const { weather, forecast, loading, error, search } = useWeather();
  const [popularCities, setPopularCities] = useState([]);
  useEffect(() => {
  loadPopularCities();
}, []);

  // Determine which UI state we're in
  const loadPopularCities = async () => {
  const cities = [
    'Pune',
    'Mumbai',
    'Delhi',
    'London',
    'Tokyo',
    'New York'
  ];

  try {
    const results = await Promise.all(
      cities.map(async (city) => {
        const res = await fetch(
          `http://localhost:5000/api/weather?city=${city}`
        );

        const json = await res.json();
        return json.data;
      })
    );

    setPopularCities(results);
  } catch (err) {
    console.error('Error loading cities:', err);
  }
};
  const showDefault = !loading && !error && !weather;

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">
          <span className="app__title-icon">🌤</span>
          WeatherNow
        </h1>
        <p className="app__subtitle">Real-time weather &amp; 5-day forecast</p>
      </header>

      <main className="app__main">
        <h2 className="popular-title">Popular Cities</h2>

<div className="city-grid">
  {popularCities.map((city) => (
    <div
      key={city.city}
      className="city-card"
      onClick={() => search(city.city)}
    >
      <h3>{city.city}</h3>
      <img
  src={`https://openweathermap.org/img/wn/${city.icon}@2x.png`}
  alt={city.description}
/>

      <h1>{city.temperature}°C</h1>

      <p>
  {city.description === "clear sky" && "☀️ Clear Sky"}
  {city.description === "few clouds" && "🌤 Few Clouds"}
  {city.description === "scattered clouds" && "☁️ Scattered Clouds"}
  {city.description === "broken clouds" && "☁️ Broken Clouds"}
  {city.description === "light rain" && "🌧 Light Rain"}
</p>

      <small>{city.country}</small>
    </div>
  ))}
</div>
        <SearchBar onSearch={search} loading={loading} />

        {loading && <LoadingSpinner />}

        {error && <ErrorMessage message={error} />}

        {weather && !loading && (
          <>
            <WeatherCard weather={weather} />
            <ForecastSection forecast={forecast} />
          </>
        )}

        {showDefault && (
          <div className="default-state">
            <div className="default-state__emoji">🔍</div>
            <p className="default-state__text">Search for a city to get started</p>
            <p className="default-state__hint">Try "London", "Tokyo", or "New York"</p>
          </div>
        )}
      </main>

      <footer className="app__footer">
        <p>Data provided by <a href="https://openweathermap.org" target="_blank" rel="noreferrer">OpenWeatherMap</a></p>
      </footer>
    </div>
  );
}

export default App;
