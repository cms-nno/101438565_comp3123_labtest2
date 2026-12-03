// Helper functions for formatting API data and choosing a theme.

export const unitSymbol = (units) => (units === 'imperial' ? '°F' : '°C');
export const speedUnit = (units) => (units === 'imperial' ? 'mph' : 'm/s');

export const round = (n) => Math.round(n);

export const capitalize = (text = '') =>
  text.replace(/\b\w/g, (c) => c.toUpperCase());

/**
 * Formats a UNIX timestamp (seconds) as the city's local time.
 * OpenWeatherMap gives `timezone` as an offset from UTC in seconds.
 */
export const formatCityTime = (unixSeconds, tzOffsetSeconds, options = {}) =>
  new Date((unixSeconds + tzOffsetSeconds) * 1000).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'UTC',
    ...options,
  });

export const formatCityDate = (unixSeconds, tzOffsetSeconds, options = {}) =>
  new Date((unixSeconds + tzOffsetSeconds) * 1000).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
    ...options,
  });

export const windDirection = (deg = 0) => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
};

/**
 * Picks a theme from the condition code and the icon's day/night flag.
 * Condition codes: https://openweathermap.org/weather-conditions
 */
export const themeFor = (weather) => {
  if (!weather) return 'theme-default';
  const { id, icon } = weather;
  const night = icon?.endsWith('n');
  if (id >= 200 && id < 300) return 'theme-thunder';
  if (id >= 300 && id < 600) return 'theme-rain';
  if (id >= 600 && id < 700) return 'theme-snow';
  if (id >= 700 && id < 800) return 'theme-mist';
  if (id === 800) return night ? 'theme-clear-night' : 'theme-clear-day';
  return night ? 'theme-clouds-night' : 'theme-clouds';
};

/**
 * Turns the 3-hour forecast list into one entry per day:
 * min/max temperature and the icon closest to midday.
 */
export const dailyForecast = (forecast) => {
  if (!forecast?.list) return [];
  const tz = forecast.city?.timezone ?? 0;
  const days = new Map();

  forecast.list.forEach((item) => {
    const local = new Date((item.dt + tz) * 1000);
    const key = local.toISOString().slice(0, 10);
    const hour = local.getUTCHours();
    const day = days.get(key) ?? { key, dt: item.dt, min: Infinity, max: -Infinity, pop: 0, pick: null, gap: 99 };
    day.min = Math.min(day.min, item.main.temp_min);
    day.max = Math.max(day.max, item.main.temp_max);
    day.pop = Math.max(day.pop, item.pop ?? 0);
    const gap = Math.abs(hour - 12);
    if (gap < day.gap) {
      day.gap = gap;
      day.pick = item;
    }
    days.set(key, day);
  });

  const todayKey = new Date((Date.now() / 1000 + tz) * 1000).toISOString().slice(0, 10);
  return [...days.values()]
    .filter((d) => d.key !== todayKey)
    .slice(0, 5)
    .map((d) => ({
      key: d.key,
      dt: d.dt,
      tz,
      min: d.min,
      max: d.max,
      pop: d.pop,
      icon: d.pick.weather[0].icon,
      description: d.pick.weather[0].description,
    }));
};
