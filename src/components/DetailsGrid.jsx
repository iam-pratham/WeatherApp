import { windDirection } from '../api/weather';
import styles from './DetailsGrid.module.css';

export default function DetailsGrid({ weather }) {
  const c = weather.current;

  const uv = Math.round(c.uv_index ?? 0);
  const uvPct = Math.min((uv / 11) * 100, 100);
  let uvColor = '#4ade80', uvLabel = 'Low';
  if (uv >= 3)  { uvColor = '#facc15'; uvLabel = 'Moderate'; }
  if (uv >= 6)  { uvColor = '#fb923c'; uvLabel = 'High'; }
  if (uv >= 8)  { uvColor = '#f87171'; uvLabel = 'Very High'; }
  if (uv >= 11) { uvColor = '#c084fc'; uvLabel = 'Extreme'; }

  const humid    = c.relative_humidity_2m;
  const windSpd  = Math.round(c.wind_speed_10m);
  const windDir  = windDirection(c.wind_direction_10m);
  const windGust = Math.round(c.wind_gusts_10m);
  const vis      = (c.visibility / 1000).toFixed(1);
  const pressure = Math.round(c.pressure_msl);
  const precip   = c.precipitation?.toFixed(1) ?? '0.0';

  return (
    <div className={`${styles.grid} anim-up`} style={{ animationDelay: '160ms' }}>

      {/* Humidity */}
      <div className={`glass ${styles.card}`}>
        <div className={styles.cardHead}>
          <span className={styles.cardEmoji}>💧</span>
          <span className={styles.cardLabel}>Humidity</span>
        </div>
        <div className={styles.cardBig}>{humid}<span className={styles.unit}>%</span></div>
        <div className={styles.track}>
          <div className={styles.fill} style={{ width: `${humid}%`, background: '#38bdf8' }} />
        </div>
        <div className={styles.cardSub}>{humidity_desc(humid)}</div>
      </div>

      {/* Wind */}
      <div className={`glass ${styles.card}`}>
        <div className={styles.cardHead}>
          <span className={styles.cardEmoji}>🌬️</span>
          <span className={styles.cardLabel}>Wind</span>
        </div>
        <div className={styles.cardBig}>{windSpd}<span className={styles.unit}> km/h</span></div>
        <div className={styles.cardSub}>{windDir} · Gusts {windGust} km/h</div>
        <div className={styles.windCompass}>
          <span className={styles.compassLabel}>{windDir}</span>
          <svg viewBox="0 0 40 40" width="40" height="40" className={styles.compassSvg}>
            <circle cx="20" cy="20" r="18" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
            <polygon
              points="20,4 23,20 20,24 17,20"
              fill="#60a5fa"
              transform={`rotate(${c.wind_direction_10m}, 20, 20)`}
            />
          </svg>
        </div>
      </div>

      {/* UV Index */}
      <div className={`glass ${styles.card}`}>
        <div className={styles.cardHead}>
          <span className={styles.cardEmoji}>☀️</span>
          <span className={styles.cardLabel}>UV Index</span>
        </div>
        <div className={styles.cardBig} style={{ color: uvColor }}>{uv}</div>
        <div className={styles.track}>
          <div className={styles.fill} style={{ width: `${uvPct}%`, background: uvColor }} />
        </div>
        <div className={styles.cardSub}>{uvLabel}</div>
      </div>

      {/* Visibility */}
      <div className={`glass ${styles.card}`}>
        <div className={styles.cardHead}>
          <span className={styles.cardEmoji}>👁️</span>
          <span className={styles.cardLabel}>Visibility</span>
        </div>
        <div className={styles.cardBig}>{vis}<span className={styles.unit}> km</span></div>
        <div className={styles.cardSub}>{vis_desc(c.visibility)}</div>
      </div>

      {/* Pressure */}
      <div className={`glass ${styles.card}`}>
        <div className={styles.cardHead}>
          <span className={styles.cardEmoji}>🌡️</span>
          <span className={styles.cardLabel}>Pressure</span>
        </div>
        <div className={styles.cardBig}>{pressure}<span className={styles.unit}> hPa</span></div>
        <div className={styles.cardSub}>{pressure >= 1013 ? 'High pressure' : 'Low pressure'}</div>
      </div>

      {/* Precipitation */}
      <div className={`glass ${styles.card}`}>
        <div className={styles.cardHead}>
          <span className={styles.cardEmoji}>🌧️</span>
          <span className={styles.cardLabel}>Precipitation</span>
        </div>
        <div className={styles.cardBig}>{precip}<span className={styles.unit}> mm</span></div>
        <div className={styles.cardSub}>Current hour</div>
      </div>

    </div>
  );
}

function humidity_desc(h) {
  if (h < 25) return 'Very dry';
  if (h < 45) return 'Comfortable';
  if (h < 65) return 'Moderate';
  if (h < 80) return 'Humid';
  return 'Very humid';
}

function vis_desc(v) {
  if (v >= 10000) return 'Excellent';
  if (v >= 5000)  return 'Good';
  if (v >= 2000)  return 'Moderate';
  return 'Poor';
}
