import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import styles from './PrecipChart.module.css';

const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  return (
    <div className={styles.tip}>
      <div className={styles.tipDay}>{label}</div>
      <div className={styles.tipVal}>{payload[0]?.value} mm</div>
      <div className={styles.tipChance}>{d?.chance}% chance</div>
    </div>
  );
};

export default function PrecipChart({ weather }) {
  const daily = weather.daily;

  const data = daily.time.map((day, i) => {
    const d = new Date(day + 'T12:00:00');
    return {
      day: i === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' }),
      rain: +(daily.precipitation_sum[i] ?? 0).toFixed(2),
      chance: daily.precipitation_probability_max[i] ?? 0,
    };
  });

  return (
    <div className={`glass ${styles.card} anim-up`} style={{ animationDelay: '80ms' }}>
      <div className={styles.header}>
        <span className="section-label">🌧 Precipitation · 8-Day</span>
      </div>
      <div className={styles.chartWrap}>
        <ResponsiveContainer width="100%" height={176}>
          <BarChart data={data} margin={{ top: 12, right: 12, bottom: 0, left: -24 }} barCategoryGap="32%">
            <defs>
              <linearGradient id="rainG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#38bdf8" stopOpacity={0.85} />
                <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0.25} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.38)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}mm`} />
            <Tooltip content={<Tip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
            <Bar dataKey="rain" fill="url(#rainG)" radius={[5, 5, 0, 0]}>
              {data.map((_, i) => (
                <Cell key={i} fillOpacity={i === 0 ? 1 : 0.68} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
