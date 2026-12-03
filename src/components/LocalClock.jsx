import { useEffect, useState } from 'react';
import { interval } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { formatCityDate, formatCityTime } from '../utils/format';

/**
 * Live clock showing the searched city's local time.
 * Uses an RxJS interval observable that ticks every second; the subscription
 * is created when the component mounts and removed when it unmounts.
 *
 * Props: timezone (offset from UTC in seconds, from the API)
 */
export default function LocalClock({ timezone }) {
  const [now, setNow] = useState(() => Math.floor(Date.now() / 1000));

  useEffect(() => {
    const sub = interval(1000)
      .pipe(
        startWith(0),
        map(() => Math.floor(Date.now() / 1000))
      )
      .subscribe(setNow);
    return () => sub.unsubscribe();
  }, []);

  return (
    <p className="clock">
      {formatCityDate(now, timezone)} · {formatCityTime(now, timezone)}
    </p>
  );
}
