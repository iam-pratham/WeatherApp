import {
  AreaChart, Area, XAxis, YAxis,
  Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';
import { formatHour } from '../api/weather';
import styles from './TempChart.module.css';

const Tip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  return (
    <div className={styles.tip}>
      <div className={styles.tipTime}>{d?.label}</div>
      <div className={styles.tipTemp}>{Math.round(payload[0]?.value)}°</div>
      {payload[1] && (
        <div className={styles.tipFeel} style={{ color: '#fb923c' }}>
          Feels {Math.round(payload[1]?.value)}°
        </div>
      )}
    </div>
  );
};

export default function TempChart({ weather }) {
  const tz     = weather.timezone;
  const hourly = weather.hourly;
  const now    = new Date();

  const nowIdx = hourly.time.findIndex(t => new Date(t) > now);
  const start  = Math.max(0, nowIdx - 1);
  const end    = Math.min(hourly.time.length, start + 24);

  const data = Array.from({ length: end - start }, (_, i) => {
    const idx = start + i;
    return {
      label: formatHour(hourly.time[idx], tz),
      temp:  hourly.temperature_2m[idx],
      feels: hourly.apparent_temperature[idx],
    };
  });

  return (
    <div className={`glass ${styles.card} anim-up`} style={{ animationDelay: '0ms' }}>
      <div className={styles.header}>
        <span className="section-label">📈 Temperature · 24h</span>
        <div className={styles.legend}>
          <span className={styles.dot} style={{ background: '#60a5fa' }} />Temp
          <span className={styles.dot} style={{ background: '#fb923c', marginLeft: 10 }} />Feels like
        </div>
      </div>
      <div className={styles.chartWrap}>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={data} margin={{ top: 14, right: 16, bottom: 0, left: -22 }}>
            <defs>
              <linearGradient id="tg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#60a5fa" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#60a5fa" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#fb923c" stopOpacity={0.32} />
                <stop offset="100%" stopColor="#fb923c" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }}
              axisLine={false} tickLine={false}
              interval={3}
            />
            <YAxis
              tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }}
              axisLine={false} tickLine={false}
              tickFormatter={v => `${Math.round(v)}°`}
            />
            <Tooltip
              content={<Tip />}
              cursor={{ stroke: 'rgba(255,255,255,0.12)', strokeWidth: 1, strokeDasharray: '4 3' }}
            />
            <Area type="monotone" dataKey="temp"  stroke="#60a5fa" strokeWidth={2}   fill="url(#tg)" dot={false} activeDot={{ r: 4, fill: '#60a5fa', strokeWidth: 0 }} />
            <Area type="monotone" dataKey="feels" stroke="#fb923c" strokeWidth={1.5} fill="url(#fg)" dot={false} strokeDasharray="5 3" activeDot={{ r: 3, fill: '#fb923c', strokeWidth: 0 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
