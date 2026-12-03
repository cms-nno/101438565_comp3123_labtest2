import { formatCityTime, round, speedUnit, windDirection } from '../utils/format';

/** One small stat tile. Props: icon, label, value */
function Stat({ icon, label, value }) {
  return (
    <div className="stat">
      <span className="stat__icon" aria-hidden="true">{icon}</span>
      <span className="stat__label">{label}</span>
      <span className="stat__value">{value}</span>
    </div>
  );
}

/**
 * Grid of extra details from the API response.
 * Props: data (current-weather API response), units
 */
export default function WeatherDetails({ data, units }) {
  const { main, wind, visibility, clouds, sys, timezone } = data;

  return (
    <section className="card">
      <h3 className="card__title">Today's details</h3>
      <div className="stats">
        <Stat icon="💧" label="Humidity" value={`${main.humidity}%`} />
        <Stat
          icon="🌬️"
          label="Wind"
          value={`${round(wind.speed)} ${speedUnit(units)} ${windDirection(wind.deg)}`}
        />
        <Stat icon="🧭" label="Pressure" value={`${main.pressure} hPa`} />
        <Stat
          icon="👁️"
          label="Visibility"
          value={
            visibility == null
              ? '—'
              : units === 'imperial'
                ? `${(visibility / 1609.34).toFixed(1)} mi`
                : `${(visibility / 1000).toFixed(1)} km`
          }
        />
        <Stat icon="☁️" label="Cloud cover" value={`${clouds?.all ?? 0}%`} />
        <Stat icon="🌅" label="Sunrise" value={formatCityTime(sys.sunrise, timezone)} />
        <Stat icon="🌇" label="Sunset" value={formatCityTime(sys.sunset, timezone)} />
        <Stat icon="📍" label="Coordinates" value={`${data.coord.lat.toFixed(2)}, ${data.coord.lon.toFixed(2)}`} />
      </div>
    </section>
  );
}
