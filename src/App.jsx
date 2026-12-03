import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';
import UnitToggle from './components/UnitToggle';
import CurrentWeather from './components/CurrentWeather';
import WeatherDetails from './components/WeatherDetails';
import Forecast from './components/Forecast';
import RecentSearches from './components/RecentSearches';
import { ErrorMessage, Loader } from './components/StatusMessage';
import useWeather from './hooks/useWeather';
import { themeFor } from './utils/format';

const DEFAULT_CITY = 'Toronto';
const RECENT_KEY = 'skycast-recent';
const MAX_RECENT = 5;

const loadRecent = () => {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY)) ?? [];
  } catch {
    return [];
  }
};

export default function App() {
  // ---- State ----
  const [units, setUnits] = useState('metric');
  const [location, setLocation] = useState({ city: DEFAULT_CITY }); // { city } or { coords }
  const [recent, setRecent] = useState(loadRecent);
  const [geoError, setGeoError] = useState('');

  // The hook fetches data whenever location or units change (useEffect inside).
  const { data, loading, error } = useWeather({ ...location, units });

  // ---- Effects ----
  // Save recent searches whenever they change.
  useEffect(() => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
    } catch {
      /* storage unavailable – ignore */
    }
  }, [recent]);

  // Add a city to "recent" after it loads successfully.
  useEffect(() => {
    const name = data?.current?.name;
    if (!name) return;
    setRecent((prev) => [name, ...prev.filter((c) => c.toLowerCase() !== name.toLowerCase())].slice(0, MAX_RECENT));
  }, [data]);

  // Update the browser tab title with the current city and temperature.
  useEffect(() => {
    if (data?.current) {
      document.title = `${Math.round(data.current.main.temp)}° ${data.current.name} – SkyCast`;
    }
  }, [data]);

  // ---- Handlers (passed to children as props) ----
  const handleSearch = (city) => {
    setGeoError('');
    setLocation({ city });
  };

  const handleLocate = () => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoError('');
        setLocation({ coords: { lat: pos.coords.latitude, lon: pos.coords.longitude } });
      },
      () => setGeoError('Location permission was denied.')
    );
  };

  const theme = themeFor(data?.current?.weather?.[0]);
  const message = geoError || error;

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <header className="header">
          <h1 className="logo">
            <img src="https://openweathermap.org/img/wn/02d.png" alt="" width="48" height="48" />
            SkyCast
          </h1>
          <UnitToggle units={units} onChange={setUnits} />
        </header>

        <SearchBar onSearch={handleSearch} onLocate={handleLocate} loading={loading} />
        <RecentSearches items={recent} onSelect={handleSearch} onClear={() => setRecent([])} />

        {message && <ErrorMessage message={message} />}
        {loading && !data && <Loader />}

        {data && (
          <main className={loading ? 'grid is-loading' : 'grid'}>
            <CurrentWeather data={data.current} units={units} />
            <WeatherDetails data={data.current} units={units} />
            <Forecast forecast={data.forecast} />
          </main>
        )}

        <footer className="footer">
          Weather data from{' '}
          <a href="https://openweathermap.org/" target="_blank" rel="noreferrer">
            OpenWeatherMap
          </a>{' '}
          · COMP3123 Lab Test 2
        </footer>
      </div>
    </div>
  );
}
