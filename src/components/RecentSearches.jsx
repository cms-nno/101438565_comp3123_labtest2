/**
 * Chips for recently searched cities. Clicking one searches it again.
 * Props: items (string[]), onSelect(city), onClear()
 */
export default function RecentSearches({ items, onSelect, onClear }) {
  if (!items.length) return null;

  return (
    <div className="recent">
      <span className="recent__label">Recent:</span>
      {items.map((city) => (
        <button key={city} type="button" className="chip" onClick={() => onSelect(city)}>
          {city}
        </button>
      ))}
      <button type="button" className="chip chip--clear" onClick={onClear} aria-label="Clear recent searches">
        ✕
      </button>
    </div>
  );
}
