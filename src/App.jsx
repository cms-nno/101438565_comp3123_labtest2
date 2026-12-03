import { useState } from 'react';
import SearchBar from './components/SearchBar';
import { ErrorMessage, Loader } from './components/StatusMessage';
import useWeather from './hooks/useWeather';
import { iconUrl } from './services/weatherService';

// Stage 3: search any city. Fetching moved into the useWeather hook (RxJS).
export default function App() {
  const [city, setCity] = useState('Toronto');
  const { data, loading, error } = useWeather({ city, units: 'metric' });

  return (
    <div className="app">
      <h1>SkyCast</h1>
      <SearchBar onSearch={setCity} loading={loading} />

      {error && <ErrorMessage message={error} />}
      {loading && !data && <Loader />}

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
