// components/ForecastCard.jsx
// A single day card in the 5-day forecast strip.
// Kept small and focused — ForecastSection maps over these.

import { formatForecastDate, capitalise } from '../utils/formatDate';

const ICON_URL = (icon) => `https://openweathermap.org/img/wn/${icon}@2x.png`;

function ForecastCard({ day }) {
  return (
    <div className="forecast-card">
      <p className="forecast-card__date">{formatForecastDate(day.date)}</p>
      <img
        src={ICON_URL(day.icon)}
        alt={day.description}
        className="forecast-card__icon"
      />
      <p className="forecast-card__temp">{day.temperature}°C</p>
      <p className="forecast-card__desc">{capitalise(day.description)}</p>
    </div>
  );
}

export default ForecastCard;
