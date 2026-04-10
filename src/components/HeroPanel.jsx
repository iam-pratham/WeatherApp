import { getWmoInfo, formatTime } from '../api/weather';
import styles from './HeroPanel.module.css';

export default function HeroPanel({ weather, location }) {
  const c       = weather.current;
  const daily   = weather.daily;
  const tz      = weather.timezone;
  const wmo     = getWmoInfo(c.weather_code);
  const hi      = Math.round(daily.temperature_2m_max[0]);
  const lo      = Math.round(daily.temperature_2m_min[0]);
  const sunrise = formatTime(daily.sunrise[0], tz);
  const sunset  = formatTime(daily.sunset[0], tz);

  return (
    <div className={`glass ${styles.panel} anim-up`} style={{ animationDelay: '0ms' }}>
      {/* Inner glow */}
      <div className={styles.glow} aria-hidden="true" />

      {/* Location row */}
      <div className={styles.locRow}>
        <div>
          <h1 className={styles.city}>{location.name}</h1>
          <p className={styles.region}>
            {location.state ? `${location.state} · ` : ''}{location.country}
          </p>
        </div>
        <span className={`${styles.weatherEmoji} anim-float`} role="img" aria-label={wmo.label}>
          {wmo.icon}
        </span>
      </div>

      {/* Big temperature */}
      <div className={styles.tempBlock}>
        <span className={styles.tempNum}>{Math.round(c.temperature_2m)}</span>
        <span className={styles.tempDeg}>°C</span>
      </div>

      {/* Condition + H/L */}
      <div className={styles.condRow}>
        <span className={styles.condition}>{wmo.label}</span>
        <span className={styles.hl}>H:{hi}° · L:{lo}°</span>
      </div>

      {/* Feels like pill */}
      <div className={styles.feelsPill}>
        Feels like {Math.round(c.apparent_temperature)}°C
      </div>

      {/* Divider */}
      <div className={styles.divider} />

      {/* Stat row */}
      <div className={styles.statRow}>
        <Stat label="Humidity"   value={`${c.relative_humidity_2m}%`}        icon="💧" />
        <Stat label="Wind"       value={`${Math.round(c.wind_speed_10m)} km/h`} icon="💨" />
        <Stat label="UV Index"   value={uvLabel(c.uv_index)}                  icon="☀️" />
        <Stat label="Pressure"   value={`${Math.round(c.pressure_msl)}`}      icon="🌡️" sub="hPa" />
      </div>

      {/* Sun times */}
      <div className={styles.sunRow}>
        <div className={styles.sunItem}>
          <span className={styles.sunIcon}>🌅</span>
          <span className={styles.sunLabel}>Sunrise</span>
          <span className={styles.sunTime}>{sunrise}</span>
        </div>
        <div className={styles.sunDivider} />
        <div className={styles.sunItem}>
          <span className={styles.sunIcon}>🌇</span>
          <span className={styles.sunLabel}>Sunset</span>
          <span className={styles.sunTime}>{sunset}</span>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, label, value, sub }) {
  return (
    <div className={styles.stat}>
      <span className={styles.statIcon}>{icon}</span>
      <span className={styles.statLabel}>{label}</span>
      <span className={styles.statValue}>{value}{sub && <span className={styles.statSub}> {sub}</span>}</span>
    </div>
  );
}

function uvLabel(uv) {
  if (uv < 3)  return 'Low';
  if (uv < 6)  return 'Mod';
  if (uv < 8)  return 'High';
  if (uv < 11) return 'V.High';
  return 'Extreme';
}
