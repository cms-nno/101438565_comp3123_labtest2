import { useState } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import WeatherDetails from './components/WeatherDetails';
import { ErrorMessage, Loader } from './components/StatusMessage';
import useWeather from './hooks/useWeather';

// Stage 4: display components that receive the API data through props.
export default function App() {
  const [city, setCity] = useState('Toronto');
  const units = 'metric';
  const { data, loading, error } = useWeather({ city, units });

  return (
    <div className="app">
      <h1>SkyCast</h1>
      <SearchBar onSearch={setCity} loading={loading} />

      {error && <ErrorMessage message={error} />}
      {loading && !data && <Loader />}

      {data && (
        <main>
          <CurrentWeather data={data.current} units={units} />
          <WeatherDetails data={data.current} units={units} />
        </main>
      )}
    </div>
  );
}
