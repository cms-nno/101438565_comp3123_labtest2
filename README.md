# SkyCast – React Weather App (COMP3123 Lab Test 2)

A React weather app. Search for any city to see the current weather and a 5-day forecast. The data comes live from the **OpenWeatherMap API**.

- **Live demo:** _add your Vercel URL here_
- **GitHub repo:** _add your repo URL here_

## Features

- Search any city (for example `Toronto`, `Paris`, or `London,GB`)
- Current weather: temperature, condition, weather icon, feels-like, high/low
- Details: humidity, wind (speed and direction), pressure, visibility, cloud cover, sunrise/sunset, coordinates
- 5-day forecast with daily high/low and chance of precipitation
- °C / °F toggle, which re-fetches the data in the selected units
- 📍 "Use my location" button that uses browser geolocation
- Recent searches, saved in `localStorage`
- Live clock showing the city's local time
- Background theme that changes with the weather (clear day/night, clouds, rain, thunder, snow, mist)
- Loading and error states (city not found, invalid key, network error)
- Responsive layout and the Poppins font from Google Fonts

## API used

**OpenWeatherMap** (free tier) – https://openweathermap.org/api

| Purpose | Endpoint |
| --- | --- |
| Current weather | `GET https://api.openweathermap.org/data/2.5/weather?q={city}&units=metric&appid={API_KEY}` |
| 5-day / 3-hour forecast | `GET https://api.openweathermap.org/data/2.5/forecast?q={city}&units=metric&appid={API_KEY}` |
| Weather icons | `https://openweathermap.org/img/wn/{icon}@2x.png` |

### Sample response

`sample-data/weather_api_output.json` is the sample `/weather` response provided with the assignment. The app reads these fields from it: `name`, `sys.country`, `weather[0].description/icon/id`, `main.temp/feels_like/temp_min/temp_max/humidity/pressure`, `wind.speed/deg`, `visibility`, `clouds.all`, `sys.sunrise/sunset`, `timezone`, and `coord`. The sample temperatures are in **Kelvin** because that request had no `units` parameter. This app always sends `units=metric` or `units=imperial`, so it displays °C or °F.

## Tech stack

- React 18 (function components and hooks) with Vite
- axios for HTTP requests
- RxJS for observables (`Subject`, `forkJoin`, `interval`, `debounceTime`, `switchMap`, `catchError`)

## How the requirements are met

| Requirement | Where |
| --- | --- |
| **State** (`useState`) | `App.jsx` (units, location, recent searches); `useWeather.js` (data, loading, error); `SearchBar.jsx` (input text) |
| **Effects** (`useEffect`) | `useWeather.js` fetches on load and whenever the city or units change; `App.jsx` saves recent searches and updates the page title |
| **Lifecycle** | `useEffect` cleanup functions unsubscribe from RxJS streams on unmount (`useWeather.js`, `LocalClock.jsx`) |
| **Props** | `App` passes data and callbacks to `SearchBar`, `UnitToggle`, `CurrentWeather`, `WeatherDetails`, `Forecast`, `RecentSearches`, `LocalClock` |
| **RxJS observables** | `weatherService.js` returns Observables (`from` + `forkJoin`); `useWeather.js` uses a `Subject` with `debounceTime` and `switchMap`; `LocalClock.jsx` uses `interval` |
| **API calls** | axios in `src/services/weatherService.js` |
| **Interactivity** | City search, °C/°F toggle, geolocation, recent-search chips |

## Project structure

```
src/
├── main.jsx                 # Entry point – renders <App />
├── App.jsx                  # Main component: state, handlers, layout
├── index.css                # Styles and weather themes
├── hooks/
│   └── useWeather.js        # Custom hook: RxJS pipeline + useEffect
├── services/
│   └── weatherService.js    # axios calls wrapped in RxJS Observables
├── utils/
│   └── format.js            # Formatting, theme picker, forecast grouping
└── components/
    ├── SearchBar.jsx
    ├── UnitToggle.jsx
    ├── CurrentWeather.jsx
    ├── LocalClock.jsx
    ├── WeatherDetails.jsx
    ├── Forecast.jsx
    ├── RecentSearches.jsx
    └── StatusMessage.jsx    # Loader + ErrorMessage
```

## Setup

You need **Node.js 18 or newer**.

```bash
# 1. Install dependencies (this creates node_modules)
npm install

# 2. Add your API key
cp .env.example .env          # on Windows: copy .env.example .env
#    then edit .env:  VITE_OWM_API_KEY=your_real_key

# 3. Start the dev server
npm run dev                   # open http://localhost:5173

# 4. Production build (optional)
npm run build && npm run preview
```

## Deployment (Vercel)

1. Push the repo to GitHub.
2. On vercel.com, choose **Add New → Project** and import the repo. Vercel detects Vite automatically.
3. Under **Environment Variables**, add `VITE_OWM_API_KEY` with your key.
4. Click **Deploy**.

## Screenshots

_Add the screenshots you take of your app to the `screenshots/` folder, then update the paths below._

| Home (Toronto) | Search result | Error state |
| --- | --- | --- |
| ![Home](screenshots/home.png) | ![Search](screenshots/search.png) | ![Error](screenshots/error.png) |

## Notes and assumptions

- The free OpenWeatherMap plan does not include the 16-day forecast (`/forecast/daily`), so the app builds a 5-day forecast from the free `/forecast` endpoint (3-hour steps). For each day it shows the min/max temperature and the icon closest to midday.
- A new API key can take up to 2 hours to activate. Until then, the API returns `401`, and the app shows "Invalid API key".
- The API key is read from the environment variable `VITE_OWM_API_KEY`. `.env` is git-ignored so the key isn't committed. Because this is a front-end-only app, the key is still visible in the browser's network requests, which is normal for a free key in a student project.
- All requests use `https` so the deployed site works without mixed-content errors.
