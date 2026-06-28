import { useEffect, useState } from 'react';
import { useFavorites } from '../context/FavoritesContext';
import { useUnit } from '../context/UnitContext';
import { getWeatherByCity } from '../services/weatherApi';
import { WeatherCard } from '../components/WeatherCard';

export function Favorites() {
  const { favorites } = useFavorites();
  const { unit } = useUnit();
  
  const [favoriteWeather, setFavoriteWeather] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFavoriteWeather = async () => {
      if (favorites.length === 0) {
        setFavoriteWeather([]);
        return;
      }

      setLoading(true);
      setError(null);
      
      try {
        // We use Promise.all to fetch the weather for EVERY favorited city at the same time
        const weatherPromises = favorites.map((city) => getWeatherByCity(city, unit));
        const results = await Promise.all(weatherPromises);
        setFavoriteWeather(results);
      } catch (err) {
        setError("Failed to load weather for some favorite cities.");
      } finally {
        setLoading(false);
      }
    };

    fetchFavoriteWeather();
  }, [favorites, unit]); // Re-run if they add a favorite or change C/F units!

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center' }}>Your Favorite Cities</h2>
      
      {favorites.length === 0 && (
        <p style={{ textAlign: 'center', marginTop: '2rem', color: 'gray' }}>
          You haven't saved any cities yet. Search for a city and click the heart icon!
        </p>
      )}

      {loading && <p style={{ textAlign: 'center' }}>Loading your favorites...</p>}
      {error && <p style={{ textAlign: 'center', color: 'red' }}>{error}</p>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {favoriteWeather.map((weather) => (
          <WeatherCard key={weather.name} weather={weather} unit={unit} />
        ))}
      </div>
    </div>
  );
}