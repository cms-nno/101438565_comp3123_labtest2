import { useState } from 'react';

/**
 * Search form. Keeps its own input text in local state and tells the parent
 * which city to search through the `onSearch` prop.
 *
 * Props: onSearch(city), onLocate(), loading
 */
export default function SearchBar({ onSearch, onLocate, loading }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const city = text.trim();
    if (city) onSearch(city);
  };

  return (
    <form className="search" onSubmit={handleSubmit} role="search">
      <span className="search__icon" aria-hidden="true">🔍</span>
      <input
        className="search__input"
        type="text"
        placeholder="Search a city, e.g. Toronto or Paris,FR"
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="City name"
      />
      <button className="btn btn--primary" type="submit" disabled={loading || !text.trim()}>
        {loading ? 'Loading…' : 'Search'}
      </button>
      {onLocate && (
        <button
          className="btn btn--ghost"
          type="button"
          onClick={onLocate}
          title="Use my current location"
          aria-label="Use my current location"
        >
          📍
        </button>
      )}
    </form>
  );
}
