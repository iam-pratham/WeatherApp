import styles from './RainfallCard.module.css';

export default function RainfallCard({ weather }) {
  return (
    <div className={`${styles.card} card`}>
      <div className={styles.top}>
        <div className={styles.label}>Monthly Rainfall</div>
        <div className={styles.sub}>This Year</div>
      </div>
      <div className={styles.bottom}>
        <div className={styles.value}>45mm</div>
        <div className={styles.stat}>+ 17%</div>
      </div>
    </div>
  );
}
