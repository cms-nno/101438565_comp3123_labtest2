import { useEffect, useRef, useState } from 'react';
import { Subject, of } from 'rxjs';
import { catchError, debounceTime, filter, map, switchMap, tap } from 'rxjs/operators';
import { getWeatherByCity$, getWeatherByCoords$ } from '../services/weatherService';

/**
 * Custom hook that manages all weather data.
 *
 * - A RxJS Subject receives every query (city name or coordinates).
 * - debounceTime groups rapid changes (e.g. toggling units quickly).
 * - switchMap cancels the previous request when a new one arrives, so an old
 *   slow response can never overwrite a newer one.
 * - useEffect subscribes on mount and unsubscribes on unmount (lifecycle).
 */
export default function useWeather(query) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // One Subject for the life of the component.
  const query$ = useRef(new Subject()).current;

  // Mount: build the observable pipeline. Unmount: clean it up.
  useEffect(() => {
    const subscription = query$
      .pipe(
        filter((q) => q && (q.city?.trim() || q.coords)),
        debounceTime(250),
        tap(() => {
          setLoading(true);
          setError('');
        }),
        switchMap((q) => {
          const request$ = q.coords
            ? getWeatherByCoords$(q.coords.lat, q.coords.lon, q.units)
            : getWeatherByCity$(q.city.trim(), q.units);
          return request$.pipe(
            map((result) => ({ result })),
            catchError((err) => of({ error: err.message }))
          );
        })
      )
      .subscribe(({ result, error: err }) => {
        if (err) setError(err);
        else setData(result);
        setLoading(false);
      });

    return () => subscription.unsubscribe();
  }, [query$]);

  // Push a new value into the stream whenever the query changes.
  // The dependencies are the plain values (strings/numbers), not the `query`
  // object itself: the parent creates a new object on every render, so
  // depending on it would re-fetch on every render (an infinite loop).
  const { city, units, coords } = query;
  const lat = coords?.lat;
  const lon = coords?.lon;

  useEffect(() => {
    query$.next({
      city,
      units,
      coords: lat != null && lon != null ? { lat, lon } : undefined,
    });
  }, [city, units, lat, lon, query$]);

  return { data, loading, error };
}