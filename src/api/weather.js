// Using Open-Meteo (completely free, no API key required) + OpenWeatherMap geocoding
const GEO_BASE = 'https://geocoding-api.open-meteo.com/v1';
const WEATHER_BASE = 'https://api.open-meteo.com/v1';

export const WMO_CODES = {
  0: { label: 'Clear Sky', icon: '☀️', bg: ['#1a6bff', '#0d4bcc'] },
  1: { label: 'Mainly Clear', icon: '🌤️', bg: ['#2563eb', '#1d4ed8'] },
  2: { label: 'Partly Cloudy', icon: '⛅', bg: ['#3b82f6', '#2563eb'] },
  3: { label: 'Overcast', icon: '☁️', bg: ['#4b6ea8', '#374c75'] },
  45: { label: 'Foggy', icon: '🌫️', bg: ['#6b849c', '#4a5f73'] },
  48: { label: 'Icy Fog', icon: '🌫️', bg: ['#6e8fa8', '#4d6a80'] },
  51: { label: 'Light Drizzle', icon: '🌦️', bg: ['#3d6b94', '#2a4f72'] },
  53: { label: 'Drizzle', icon: '🌦️', bg: ['#30628a', '#1f4a6e'] },
  55: { label: 'Heavy Drizzle', icon: '🌧️', bg: ['#2a587e', '#18406a'] },
  61: { label: 'Light Rain', icon: '🌧️', bg: ['#2b5282', '#1e3a5f'] },
  63: { label: 'Rain', icon: '🌧️', bg: ['#234875', '#162e52'] },
  65: { label: 'Heavy Rain', icon: '🌧️', bg: ['#1e3f6a', '#12274a'] },
  71: { label: 'Light Snow', icon: '🌨️', bg: ['#5a7fa8', '#3d6080'] },
  73: { label: 'Snow', icon: '❄️', bg: ['#4c7096', '#355070'] },
  75: { label: 'Heavy Snow', icon: '❄️', bg: ['#3d607e', '#284060'] },
  80: { label: 'Rain Showers', icon: '🌦️', bg: ['#2e5c8a', '#1e4070'] },
  81: { label: 'Showers', icon: '🌧️', bg: ['#28527a', '#183860'] },
  82: { label: 'Heavy Showers', icon: '⛈️', bg: ['#1e3e60', '#122848'] },
  85: { label: 'Snow Showers', icon: '🌨️', bg: ['#4a6e8a', '#305070'] },
  86: { label: 'Heavy Snow Showers', icon: '❄️', bg: ['#3a5e78', '#224060'] },
  95: { label: 'Thunderstorm', icon: '⛈️', bg: ['#1e2d4a', '#0e1a30'] },
  96: { label: 'Thunderstorm + Hail', icon: '⛈️', bg: ['#18243c', '#0a1226'] },
  99: { label: 'Thunderstorm + Heavy Hail', icon: '⛈️', bg: ['#14203a', '#080e22'] },
};

export function getWmoInfo(code) {
  return WMO_CODES[code] || { label: 'Unknown', icon: '🌡️', bg: ['#2563eb', '#1d4ed8'] };
}

export async function searchLocations(query) {
  if (!query || query.length < 2) return [];
  const res = await fetch(
    `${GEO_BASE}/search?name=${encodeURIComponent(query)}&count=8&language=en&format=json`
  );
  if (!res.ok) throw new Error('Location search failed');
  const data = await res.json();
  return (data.results || []).map(r => ({
    id: r.id,
    name: r.name,
    country: r.country,
    countryCode: r.country_code,
    state: r.admin1 || '',
    lat: r.latitude,
    lon: r.longitude,
    timezone: r.timezone,
  }));
}

export async function fetchWeather(lat, lon, timezone = 'auto') {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    timezone,
    current: [
      'temperature_2m', 'relative_humidity_2m', 'apparent_temperature',
      'is_day', 'precipitation', 'weather_code', 'cloud_cover',
      'pressure_msl', 'wind_speed_10m', 'wind_direction_10m',
      'wind_gusts_10m', 'visibility', 'uv_index',
    ].join(','),
    hourly: [
      'temperature_2m', 'weather_code', 'precipitation_probability',
      'apparent_temperature', 'wind_speed_10m',
    ].join(','),
    daily: [
      'weather_code', 'temperature_2m_max', 'temperature_2m_min',
      'precipitation_sum', 'precipitation_probability_max',
      'wind_speed_10m_max', 'sunrise', 'sunset', 'uv_index_max',
    ].join(','),
    forecast_days: 8,
    wind_speed_unit: 'kmh',
  });

  const res = await fetch(`${WEATHER_BASE}/forecast?${params}`);
  if (!res.ok) throw new Error('Weather fetch failed');
  return res.json();
}

export function formatTime(isoString, timezone) {
  if (!isoString) return '';
  const d = new Date(isoString);
  return d.toLocaleTimeString('en-US', {
    hour: 'numeric', minute: '2-digit', hour12: true, timeZone: timezone,
  });
}

export function formatHour(isoString, timezone) {
  if (!isoString) return '';
  const d = new Date(isoString);
  const h = d.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true, timeZone: timezone }).replace(' ', '');
  return h;
}

export function formatDay(isoString, short = false) {
  const d = new Date(isoString + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: short ? 'short' : 'long' });
}

export function windDirection(deg) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
}
