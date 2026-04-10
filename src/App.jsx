import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchWeather, getWmoInfo } from './api/weather';
import SearchBar from './components/SearchBar';
import HeroPanel from './components/HeroPanel';
import HourlyStrip from './components/HourlyStrip';
import DailyList from './components/DailyList';
import TempChart from './components/TempChart';
import PrecipChart from './components/PrecipChart';
import DetailsGrid from './components/DetailsGrid';
import styles from './App.module.css';
import { RefreshCw, Loader2, AlertTriangle } from 'lucide-react';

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
  const [location, setLocation]     = useState(DEFAULT_LOCATION);
  const [weather, setWeather]       = useState(null);
  const [loading, setLoading]       = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError]           = useState('');
  const [lastUpdated, setLastUpdated] = useState(null);

  const load = useCallback(async (loc, isRefresh = false) => {
    if (isRefresh) setRefreshing(true); else setLoading(true);
    setError('');
    try {
      const data = await fetchWeather(loc.lat, loc.lon, loc.timezone || 'auto');
      setWeather(data);
      setLastUpdated(new Date());
    } catch {
      setError('Failed to load weather. Check your connection and try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(location); }, [location, load]);

  function handleSelect(loc) {
    setWeather(null);
    setLocation(loc);
  }

  // Dynamic theme from weather
  const wmo     = weather ? getWmoInfo(weather.current.weather_code) : null;
  const isDay   = weather?.current.is_day ?? 1;
  const colors  = wmo?.bg ?? ['#1d4ed8', '#0c2a82'];
  const c0      = colors[0];
  const c1      = colors[1];

  return (
    <div
      className={styles.root}
      style={{
        '--c0': c0,
        '--c1': c1,
        '--is-day': isDay,
      }}
    >
      {/* Full-bleed animated gradient sky */}
      <div className={styles.sky} aria-hidden="true">
        <div className={styles.skyOrb1} />
        <div className={styles.skyOrb2} />
        <div className={styles.skyOrb3} />
        <div className={styles.skyNoise} />
      </div>

      {/* ── Top nav ── */}
      <header className={styles.nav}>
        <div className={styles.navBrand}>
          <span className={styles.navLogo}>⛅</span>
          <span className={styles.navName}>WeatherApp</span>
        </div>
        <div className={styles.navCenter}>
          <SearchBar onSelect={handleSelect} />
        </div>
        <div className={styles.navRight}>
          {lastUpdated && !loading && (
            <span className={styles.navMeta}>
              {lastUpdated.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
            </span>
          )}
          <button
            className={styles.refreshBtn}
            onClick={() => load(location, true)}
            disabled={loading || refreshing}
            id="refresh-btn"
            title="Refresh weather"
          >
            {refreshing
              ? <Loader2 size={14} className="anim-spin" />
              : <RefreshCw size={14} />
            }
          </button>
        </div>
      </header>

      {/* ── Page body ── */}
      <div className={styles.body}>
        {/* Loading */}
        {loading && !weather && <SkeletonLayout />}

        {/* Error */}
        {!loading && error && !weather && (
          <div className={`${styles.errorState} anim-in`}>
            <AlertTriangle size={36} opacity={0.5} />
            <p className={styles.errorTitle}>Something went wrong</p>
            <p className={styles.errorMsg}>{error}</p>
            <button className={styles.retryBtn} onClick={() => load(location)}>
              Try again
            </button>
          </div>
        )}

        {/* Dashboard */}
        {weather && (
          <div className={styles.dashboard}>
            {/* Left: hero + hourly + daily */}
            <aside className={styles.aside}>
              <HeroPanel weather={weather} location={location} />
              <HourlyStrip weather={weather} />
              <DailyList weather={weather} />
            </aside>

            {/* Right: charts + details */}
            <section className={styles.content}>
              <TempChart weather={weather} />
              <div className={styles.twoCol}>
                <PrecipChart weather={weather} />
                <DetailsGrid weather={weather} />
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

function SkeletonLayout() {
  return (
    <div className={styles.skeletonDash}>
      <div className={styles.skeletonAside}>
        <div className={`skeleton ${styles.sk1}`} />
        <div className={`skeleton ${styles.sk2}`} />
        <div className={`skeleton ${styles.sk3}`} />
      </div>
      <div className={styles.skeletonContent}>
        <div className={`skeleton ${styles.sk4}`} />
        <div className={`skeleton ${styles.sk5}`} />
      </div>
    </div>
  );
}
