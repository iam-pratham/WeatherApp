import styles from './BentoStats.module.css';
import { Droplet, Sun, Wind, CloudRain } from 'lucide-react';

export default function BentoStats({ weather }) {
  const current = weather.current;
  const d1 = weather.daily;

  const stats = [
    { label: 'Humidity', value: `${current.relative_humidity_2m}%`, icon: <Droplet size={28} /> },
    { label: 'Sunset', value: d1.sunset[0].split('T')[1], icon: <Sun size={28} /> },
    { label: 'UV Index', value: `${Math.round(d1.uv_index_max[0])} of 10`, icon: <Sun size={28} /> },
    { label: 'Sunrise', value: d1.sunrise[0].split('T')[1], icon: <Sun size={28} /> },
  ];

  return (
    <div className={`card ${styles.grid}`}>
      {stats.map((s, i) => (
        <div key={i} className={styles.item}>
          <div className={styles.icon}>{s.icon}</div>
          <div className={styles.info}>
            <div className={styles.label}>{s.label}</div>
            <div className={styles.value}>{s.value}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
