import { useState, useEffect, useRef } from 'react';
import { Search, X, MapPin, Loader2 } from 'lucide-react';
import { searchLocations } from '../api/weather';
import styles from './SearchBar.module.css';

export default function SearchBar({ onSelect }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const timer = useRef(null);
  const container = useRef(null);

  useEffect(() => {
    const close = e => { if (!container.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  useEffect(() => {
    clearTimeout(timer.current);
    if (query.length < 2) { setResults([]); setOpen(false); return; }
    timer.current = setTimeout(async () => {
      setLoading(true);
      try {
        const locs = await searchLocations(query);
        setResults(locs);
        setOpen(true);
      } catch { /* silent */ }
      finally { setLoading(false); }
    }, 400);
    return () => clearTimeout(timer.current);
  }, [query]);

  function pick(loc) {
    setQuery(''); setResults([]); setOpen(false);
    onSelect(loc);
  }

  return (
    <div className={styles.wrap} ref={container}>
      <div className={styles.bar}>
        <input
          className={styles.input}
          type="text"
          placeholder="Enter city name..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          autoComplete="off"
        />
        {loading 
          ? <Loader2 size={16} className={`${styles.icon} anim-spin`} />
          : <Search size={16} className={styles.icon} />
        }
      </div>

      {open && results.length > 0 && (
        <div className={styles.dropdown}>
          {results.map((loc, i) => (
            <button key={i} className={styles.item} onClick={() => pick(loc)}>
              <span className={styles.name}>{loc.name}</span>
              <span className={styles.meta}>{loc.country}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
