import { useState } from 'react';
import styles from './MainChartPanel.module.css';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { getWmoInfo } from '../api/weather';

export default function MainChartPanel({ weather }) {
  const [tab, setTab] = useState('Temperature');
  const hourly = weather.hourly;
  
  // Prep chart data (next 24 hours)
  const chartData = hourly.time.slice(0, 12).map((t, i) => ({
    time: new Date(t).toLocaleTimeString('en-US', { hour: '2-digit', hour12: true }).toLowerCase(),
    temp: Math.round(hourly.temperature_2m[i]),
  }));

  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const dailyData = weather.daily.time.slice(0, 7).map((t, i) => ({
    day: days[new Date(t).getDay()],
    temp: Math.round(weather.daily.temperature_2m_max[i]),
    code: weather.daily.weather_code[i]
  }));

  return (
    <div className={`card ${styles.panel}`}>
      <div className={styles.tabs}>
        {['Temperature', 'Precipitation', 'Wind'].map(t => (
          <button 
            key={t} 
            className={`${styles.tab} ${tab === t ? styles.active : ''}`}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className={styles.chartArea}>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="time" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }}
              dy={15}
            />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
            />
            <Area 
               type="monotone" 
               dataKey="temp" 
               stroke="#6366f1" 
               strokeWidth={3}
               fillOpacity={1} 
               fill="url(#colorTemp)" 
               dot={{ fill: '#6366f1', r: 4, strokeWidth: 2, stroke: '#fff' }}
               label={{ position: 'top', fill: '#1e1b4b', fontSize: 12, fontWeight: 700, dy: -10 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.weekRow}>
        {dailyData.map((d, i) => {
          const wmo = getWmoInfo(d.code);
          return (
            <div key={i} className={styles.day}>
              <div className={styles.dayLabel}>{d.day}</div>
              <div className={styles.dayIcon}>{wmo.emoji}</div>
              <div className={styles.dayTemp}>{d.temp}°</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
