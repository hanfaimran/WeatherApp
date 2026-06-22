// components/ForecastSection.jsx
// Renders the heading and the row of ForecastCards.
// Separated from WeatherCard so we can conditionally render the forecast
// independently — e.g. if one API call fails and the other doesn't.

import ForecastCard from './ForecastCard';

function ForecastSection({ forecast }) {
  if (!forecast || forecast.length === 0) return null;

  return (
    <section className="forecast-section">
      <h3 className="forecast-section__title">5-Day Forecast</h3>
      <div className="forecast-section__grid">
        {forecast.map((day) => (
          <ForecastCard key={day.date} day={day} />
        ))}
      </div>
    </section>
  );
}

export default ForecastSection;
