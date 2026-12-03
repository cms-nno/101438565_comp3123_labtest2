/**
 * Celsius / Fahrenheit switch.
 * Props: units ('metric' | 'imperial'), onChange(units)
 */
export default function UnitToggle({ units, onChange }) {
  return (
    <div className="toggle" role="group" aria-label="Temperature units">
      <button
        type="button"
        className={units === 'metric' ? 'toggle__btn is-active' : 'toggle__btn'}
        onClick={() => onChange('metric')}
      >
        °C
      </button>
      <button
        type="button"
        className={units === 'imperial' ? 'toggle__btn is-active' : 'toggle__btn'}
        onClick={() => onChange('imperial')}
      >
        °F
      </button>
    </div>
  );
}
