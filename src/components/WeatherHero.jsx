import styles from './WeatherHero.module.css';

export default function WeatherHero({ weather, location }) {
  const current = weather.current;
  const temp = Math.round(current.temperature_2m);
  
  // Format time based on location's timezone if possible
  const time = new Date().toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true,
    timeZone: weather.timezone
  }).toLowerCase();

  const sunset = weather.daily.sunset[0].split('T')[1];
  const dayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <div className={`card ${styles.hero}`}>
      <img src="/landscape.png" alt="landscape" className={styles.bg} />
      <div className={styles.overlay}>
        <div className={styles.left}>
          <div className={styles.tempGroup}>
            <span className={styles.temp}>{temp}°</span>
          </div>
          <div className={styles.location}>
            {location.name}, {location.state ? `${location.state}, ` : ''}{location.country}
          </div>
        </div>
        
        <div className={styles.right}>
          <div className={styles.time}>{time}</div>
          <div className={styles.sub}>Sunset {sunset}, {dayName}</div>
        </div>
      </div>
    </div>
  );
}
