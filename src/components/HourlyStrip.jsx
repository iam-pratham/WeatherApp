import { getWmoInfo, formatHour } from '../api/weather';
import styles from './HourlyStrip.module.css';

export default function HourlyStrip({ weather }) {
  const tz     = weather.timezone;
  const hourly = weather.hourly;
  const now    = new Date();

  const nowIdx = hourly.time.findIndex(t => new Date(t) > now);
  const start  = Math.max(0, nowIdx - 1);
  const items  = Array.from({ length: 24 }, (_, i) => start + i).filter(i => i < hourly.time.length);

  const temps  = items.map(i => hourly.temperature_2m[i]);
  const minT   = Math.min(...temps);
  const maxT   = Math.max(...temps);
  const range  = maxT - minT || 1;

  return (
    <div className={`glass ${styles.strip} anim-up`} style={{ animationDelay: '80ms' }}>
      <div className={styles.header}>
        <span className="section-label">⏱ Hourly Forecast</span>
      </div>
      <div className={styles.scroll}>
        {items.map((idx, j) => {
          const isNow   = j === 0;
          const temp    = hourly.temperature_2m[idx];
          const code    = hourly.weather_code[idx];
          const precip  = hourly.precipitation_probability[idx];
          const wmo     = getWmoInfo(code);
          const barH    = Math.round(((temp - minT) / range) * 44 + 10);

          return (
            <div
              key={idx}
              className={`${styles.cell} ${isNow ? styles.nowCell : ''}`}
            >
              <span className={styles.time}>{isNow ? 'Now' : formatHour(hourly.time[idx], tz)}</span>
              <span className={styles.icon}>{wmo.icon}</span>
              {precip >= 15 && <span className={styles.precip}>{precip}%</span>}
              {precip < 15  && <span className={styles.precipGhost} />}
              <div className={styles.barWrap}>
                <div className={`${styles.bar} ${isNow ? styles.barNow : ''}`} style={{ height: barH }} />
              </div>
              <span className={`${styles.temp} ${isNow ? styles.tempNow : ''}`}>
                {Math.round(temp)}°
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
