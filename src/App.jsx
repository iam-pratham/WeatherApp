import { useState, useEffect, useCallback } from 'react';
import { fetchWeather, getWmoInfo } from './api/weather';
import SearchBar from './components/SearchBar';
import WeatherHero from './components/WeatherHero';
import BentoStats from './components/BentoStats';
import RainfallCard from './components/RainfallCard';
import MainChartPanel from './components/MainChartPanel';
import styles from './App.module.css';
import { Menu, RefreshCw, Loader2 } from 'lucide-react';

const DEFAULT_LOCATION = {
  name: 'Mumbai',
  country: 'India',
  countryCode: 'IN',
  state: 'Maharashtra',
  lat: 19.0760,
  lon: 72.8777,
  timezone: 'Asia/Kolkata',
};

export default function App() {
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (loc, isRefresh = false) => {
    if (isRefresh) setRefreshing(true); else setLoading(true);
    try {
      const data = await fetchWeather(loc.lat, loc.lon, loc.timezone || 'auto');
      setWeather(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(location); }, [location, load]);

  function handleSelect(loc) {
    setLocation(loc);
  }

  return (
    <div className={styles.app}>
      {/* ── Top Nav ── */}
      <nav className={styles.nav}>
        <div className={styles.brand}>WeatherApp</div>
        <div className={styles.navRight}>
          <SearchBar onSelect={handleSelect} />
          <button className={styles.iconBtn} onClick={() => load(location, true)}>
            {refreshing ? <Loader2 size={20} className="anim-spin" /> : <RefreshCw size={20} />}
          </button>
          <button className={styles.iconBtn}><Menu size={20} /></button>
        </div>
      </nav>

      <main className={styles.main}>
        {loading && !weather && <div className={styles.loaderArea}>Loading...</div>}
        
        {weather && (
          <div className={styles.grid}>
            {/* Top Row: Big Hero */}
            <div className={styles.heroRow}>
              <WeatherHero weather={weather} location={location} />
            </div>

            {/* Bottom Row: 2 columns */}
            <div className={styles.bottomRow}>
              {/* Left Column */}
              <div className={styles.leftCol}>
                <BentoStats weather={weather} />
                <RainfallCard weather={weather} />
              </div>

              {/* Right Column */}
              <div className={styles.rightCol}>
                <MainChartPanel weather={weather} />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
