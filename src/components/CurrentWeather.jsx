import LocalClock from './LocalClock';
import { iconUrl } from '../services/weatherService';
import { capitalize, round, unitSymbol } from '../utils/format';

/**
 * Main weather card: location, icon, temperature and description.
 * Props: data (current-weather API response), units
 */
export default function CurrentWeather({ data, units }) {
  const { name, sys, main, weather, timezone } = data;
  const condition = weather[0];
  const symbol = unitSymbol(units);

  return (
    <section className="card current">
      <div className="current__head">
        <h2 className="current__city">
          {name}
          {sys?.country && <span className="current__country">{sys.country}</span>}
        </h2>
        <LocalClock timezone={timezone} />
      </div>

      <div className="current__body">
        <img
          className="current__icon"
          src={iconUrl(condition.icon, '4x')}
          alt={condition.description}
          width="160"
          height="160"
        />
        <div>
          <p className="current__temp">
            {round(main.temp)}
            <span>{symbol}</span>
          </p>
          <p className="current__desc">{capitalize(condition.description)}</p>
          <p className="current__range">
            H: {round(main.temp_max)}° · L: {round(main.temp_min)}° · Feels like {round(main.feels_like)}°
          </p>
        </div>
      </div>
    </section>
  );
}
