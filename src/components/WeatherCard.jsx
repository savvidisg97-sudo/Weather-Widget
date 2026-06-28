import { useFavorites } from '../context/FavoritesContext';
import { Link } from 'react-router-dom';

export function WeatherCard({ weather, unit }) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  
  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`;
  const unitSymbol = unit === 'metric' ? '°C' : '°F';
  const speedSymbol = unit === 'metric' ? 'm/s' : 'mph';

  const isSaved = isFavorite(weather.name);

  const toggleFavorite = () => {
    if (isSaved) {
      removeFavorite(weather.name);
    } else {
      addFavorite(weather.name);
    }
  };

  return (
    <div className="card" style={{ textAlign: 'center', marginTop: '2rem', position: 'relative' }}>
      
      {/* The Heart Button */}
      <button 
        onClick={toggleFavorite}
        style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
      >
        {isSaved ? '❤️' : '🤍'}
      </button>

      <h2>{weather.name}</h2>
      <p style={{ textTransform: 'capitalize', color: 'gray' }}>{weather.weather[0].description}</p>
      
      <img src={iconUrl} alt="Weather icon" style={{ width: '150px' }} />
      
      <h1 style={{ margin: '0', fontSize: '3rem' }}>
        {Math.round(weather.main.temp)}{unitSymbol}
      </h1>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', margin: '1.5rem 0' }}>
        <div>
          <strong>Humidity</strong>
          <p>{weather.main.humidity}%</p>
        </div>
        <div>
          <strong>Wind</strong>
          <p>{weather.wind.speed} {speedSymbol}</p>
        </div>
      </div>

      {/* A link to Step 7: The Details Page */}
      <Link to={`/city/${weather.name}`} style={{ display: 'inline-block', marginTop: '1rem', padding: '0.5rem 1rem', backgroundColor: '#3b82f6', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
        View 5-Day Forecast
      </Link>
    </div>
  );
}