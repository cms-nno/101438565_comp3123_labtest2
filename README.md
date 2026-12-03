# Weather App – COMP3123 Lab Test 2

For this lab test I built a weather app in React. You type in a city and it shows the current weather and a 5-day forecast using the OpenWeatherMap API.

**Live site:** [_your Vercel URL_](https://101438565-comp3123-labtest2.vercel.app)
**Repo:**  https://github.com/cms-nno/101438565_comp3123_labtest2

## What it does
- Search for any city (you can add a country code too, like `London,CA`)
- Shows the temperature, weather description, icon, feels-like and high/low
- Shows humidity, wind, pressure, visibility and sunrise/sunset
- 5-day forecast
- Switch between °C and °F
- Saves your recent searches
- button to get the weather for your current location
- The background changes depending on the weather

## API
I used the **OpenWeatherMap** free API:
- Current weather: `https://api.openweathermap.org/data/2.5/weather?q={city}&units=metric&appid={API_KEY}`
- Forecast: `https://api.openweathermap.org/data/2.5/forecast?q={city}&units=metric&appid={API_KEY}`
- Icons: `https://openweathermap.org/img/wn/{icon}@2x.png`

## How I used React
| Concept | Where I used it |
| --- | --- |
| useState | `App.jsx`, `SearchBar.jsx`, `useWeather.js` |
| useEffect / lifecycle | `useWeather.js` fetches when the page loads and when you search, and unsubscribes when the component unmounts |
| Props | `App` sends the weather data and functions down to the components |
| RxJS | `Subject`, `debounceTime` and `switchMap` in `useWeather.js`, `forkJoin` in `weatherService.js`, `interval` for the clock |
| API calls | axios in `weatherService.js` |

## How to run it
```bash
npm install
cp .env.example .env     # on Windows: copy .env.example .env
```
Put your API key in `.env` like this: `VITE_OWM_API_KEY=your_key`. Then run:
```bash
npm run dev
```
and open http://localhost:5173.

## Screenshots
![Home](screenshots/home.png)
![Search](screenshots/search.png)
![fahrenheit](screenshots/fahrenheit.png)
![PostMan](screenshots/PostmanGetWeather.png)
![PostMan](screenshots/PostmanGetForCast.png)
![Vercel Page](screenshots/Vercel_Deploy.png)
![Github](screenshots/GitHubRepo.png)


## Notes
- The 16-day forecast isn't free, so I made the 5-day forecast from the free `/forecast` endpoint, which gives data every 3 hours.
- New API keys can take a couple of hours to start working.
- `sample-data/weather_api_output.json` is the sample response we were given. The temperatures in it are in Kelvin because no units were set. My app uses metric or imperial.