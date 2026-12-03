import axios from 'axios';
import { forkJoin, from, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

/**
 * OpenWeatherMap service.
 * Every function returns an RxJS Observable (instead of a Promise) so the UI
 * can compose requests with operators such as debounceTime and switchMap.
 */

const API_KEY = import.meta.env.VITE_OWM_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const client = axios.create({ baseURL: BASE_URL, timeout: 10000 });

// Builds the OpenWeatherMap icon URL, e.g. https://openweathermap.org/img/wn/10d@2x.png
export const iconUrl = (code, size = '2x') =>
  `https://openweathermap.org/img/wn/${code}@${size}.png`;

// Wraps an axios GET call in an Observable.
const get$ = (path, params) =>
  from(client.get(path, { params: { ...params, appid: API_KEY } })).pipe(map((res) => res.data));

// Converts axios errors into a short, user-friendly message.
const toFriendlyError = (err) => {
  const status = err?.response?.status;
  let message = 'Something went wrong. Please try again.';
  if (!API_KEY) message = 'Missing API key. Add VITE_OWM_API_KEY to your .env file.';
  else if (status === 404) message = 'City not found. Check the spelling and try again.';
  else if (status === 401) message = 'Invalid API key. New keys can take up to 2 hours to activate.';
  else if (status === 429) message = 'Too many requests. Please wait a moment.';
  else if (err?.code === 'ECONNABORTED') message = 'The request timed out. Check your connection.';
  else if (!err?.response) message = 'Network error. Check your internet connection.';
  return throwError(() => new Error(message));
};

/** Current weather for a city: GET /weather?q={city}&units={units}&appid={key} */
export const getCurrentWeather$ = (city, units = 'metric') =>
  get$('/weather', { q: city, units });

/** 5-day / 3-hour forecast for a city: GET /forecast?q={city}&units={units}&appid={key} */
export const getForecast$ = (city, units = 'metric') =>
  get$('/forecast', { q: city, units });

/** Current weather + forecast for a city, fetched in parallel with forkJoin. */
export const getWeatherByCity$ = (city, units = 'metric') =>
  forkJoin({
    current: getCurrentWeather$(city, units),
    forecast: getForecast$(city, units),
  }).pipe(catchError(toFriendlyError));

/** Same as above but using latitude/longitude (used by "Use my location"). */
export const getWeatherByCoords$ = (lat, lon, units = 'metric') =>
  forkJoin({
    current: get$('/weather', { lat, lon, units }),
    forecast: get$('/forecast', { lat, lon, units }),
  }).pipe(catchError(toFriendlyError));
