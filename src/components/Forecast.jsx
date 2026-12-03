import { iconUrl } from '../services/weatherService';
import { capitalize, dailyForecast, formatCityDate, round } from '../utils/format';

/** A single forecast day. Props: day */
function ForecastDay({ day }) {
  return (
    <li className="forecast__day">
      <span className="forecast__name">{formatCityDate(day.dt, day.tz, { weekday: 'short', month: undefined, day: undefined })}</span>
      <img src={iconUrl(day.icon)} alt={day.description} width="64" height="64" title={capitalize(day.description)} />
      <span className="forecast__temps">
        <strong>{round(day.max)}°</strong> <span>{round(day.min)}°</span>
      </span>
      <span className="forecast__pop" title="Chance of precipitation">💧 {Math.round(day.pop * 100)}%</span>
    </li>
  );
}

/**
 * 5-day forecast built from the /forecast endpoint.
 * Props: forecast (forecast API response)
 */
export default function Forecast({ forecast }) {
  const days = dailyForecast(forecast);
  if (!days.length) return null;

  return (
    <section className="card">
      <h3 className="card__title">5-day forecast</h3>
      <ul className="forecast">
        {days.map((day) => (
          <ForecastDay key={day.key} day={day} />
        ))}
      </ul>
    </section>
  );
}
