import { getWmoInfo, formatDay } from '../api/weather';
import styles from './DailyList.module.css';

export default function DailyList({ weather }) {
  const daily    = weather.daily;
  const allMins  = daily.temperature_2m_min;
  const allMaxs  = daily.temperature_2m_max;
  const globalMin = Math.min(...allMins);
  const globalMax = Math.max(...allMaxs);
  const range     = globalMax - globalMin || 1;

  return (
    <div className={`glass ${styles.card} anim-up`} style={{ animationDelay: '130ms' }}>
      <div className={styles.header}>
        <span className="section-label">📅 8-Day Forecast</span>
      </div>
      <div className={styles.list}>
        {daily.time.map((day, i) => {
          const wmo    = getWmoInfo(daily.weather_code[i]);
          const hi     = Math.round(daily.temperature_2m_max[i]);
          const lo     = Math.round(daily.temperature_2m_min[i]);
          const precip = daily.precipitation_probability_max[i];
          const barL   = ((daily.temperature_2m_min[i] - globalMin) / range) * 100;
          const barW   = ((daily.temperature_2m_max[i] - daily.temperature_2m_min[i]) / range) * 100;

          return (
            <div key={day} className={`${styles.row} ${i === 0 ? styles.rowToday : ''}`}>
              <span className={styles.dayLabel}>{i === 0 ? 'Today' : formatDay(day, true)}</span>
              <span className={styles.icon}>{wmo.icon}</span>
              <span className={`${styles.precip} ${precip < 15 ? styles.precipHide : ''}`}>
                {precip >= 15 ? `${precip}%` : ''}
              </span>
              <div className={styles.tempRange}>
                <span className={styles.lo}>{lo}°</span>
                <div className={styles.track}>
                  <div
                    className={styles.fill}
                    style={{ left: `${barL}%`, width: `${barW}%` }}
                  />
                </div>
                <span className={styles.hi}>{hi}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
