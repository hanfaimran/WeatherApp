// components/WeatherCard.jsx
// Displays the current weather for the searched city.
// Receives a `weather` object shaped by our backend route.

import { formatDatetime, capitalise } from '../utils/formatDate';

// OWM icon URL pattern — w100 gives a decent 2x resolution icon
const ICON_URL = (icon) => `https://openweathermap.org/img/wn/${icon}@2x.png`;

function WeatherCard({ weather }) {
  return (
    <div className="weather-card">
      <div className="weather-card__header">
        <div>
          <h2 className="weather-card__city">
            {weather.city}, <span className="weather-card__country">{weather.country}</span>
          </h2>
          <p className="weather-card__datetime">{formatDatetime(weather.datetime)}</p>
        </div>
        <img
          src={ICON_URL(weather.icon)}
          alt={weather.description}
          className="weather-card__icon"
        />
      </div>

      <div className="weather-card__temp-row">
        <span className="weather-card__temp">{weather.temperature}°C</span>
        <span className="weather-card__desc">{capitalise(weather.description)}</span>
      </div>

      <div className="weather-card__details">
        <div className="detail">
          <span className="detail__label">Feels like</span>
          <span className="detail__value">{weather.feelsLike}°C</span>
        </div>
        <div className="detail">
          <span className="detail__label">Humidity</span>
          <span className="detail__value">{weather.humidity}%</span>
        </div>
        <div className="detail">
          <span className="detail__label">Wind speed</span>
          <span className="detail__value">{weather.windSpeed} m/s</span>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
