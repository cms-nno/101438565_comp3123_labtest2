import { useEffect, useState } from 'react';
import { getWeatherByCity$, iconUrl } from './services/weatherService';

// Stage 2: fetch Toronto's weather once when the page loads.
export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  // Runs once on mount (empty dependency array).
  useEffect(() => {
    const subscription = getWeatherByCity$('Toronto', 'metric').subscribe({
      next: (result) => setData(result),
      error: (err) => setError(err.message),
    });
    // Cleanup on unmount: cancel the subscription.
    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="app">
      <h1>SkyCast</h1>
      {error && <p>⚠️ {error}</p>}
      {!data && !error && <p>Loading…</p>}
      {data && (
        <div>
          <h2>
            {data.current.name}, {data.current.sys.country}
          </h2>
          <img src={iconUrl(data.current.weather[0].icon)} alt={data.current.weather[0].description} />
          <p>{Math.round(data.current.main.temp)}°C</p>
          <p>{data.current.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}
