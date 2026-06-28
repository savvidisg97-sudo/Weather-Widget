import { useState } from 'react';
import { getWeatherByCity, getWeatherByCoords, getUserLocation } from '../services/weatherApi';
import { useUnit } from '../context/UnitContext';
import { WeatherCard } from '../components/WeatherCard';

export function Home() {
  const { unit } = useUnit();
  
  // State variables for our form and data
  const [searchQuery, setSearchQuery] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Handle the form submission (Search by City)
  const handleSearch = async (e) => {
    e.preventDefault(); // Prevents the page from refreshing when you hit Enter
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const data = await getWeatherByCity(searchQuery, unit);
      setWeatherData(data);
      setSearchQuery(''); // Clear the input after searching
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  // Handle the Location button (Search by Coordinates)
  const handleLocation = async () => {
    setLoading(true);
    setError(null);
    try {
      const coords = await getUserLocation();
      const data = await getWeatherByCoords(coords.lat, coords.lon, unit);
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2 style={{ textAlign: 'center', marginTop: '0', marginBottom: '1.5rem' }}>Weather Search</h2>
      
      {/* Search Form */}
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
        <input 
          type="text" 
          placeholder="Enter a city name..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ flex: 1 }}
        />
        <button type="submit">
          Search
        </button>
      </form>

      {/* Location Button */}
      <button 
        onClick={handleLocation} 
        className="secondary"
        style={{ width: '100%', marginTop: '1rem' }}
      >
        📍 Use My Current Location
      </button>

      {/* Feedback Messages */}
      {loading && <p style={{ textAlign: 'center', marginTop: '2rem' }}>Loading weather data...</p>}
      {error && <p style={{ textAlign: 'center', color: 'red', marginTop: '2rem' }}>{error}</p>}

      {/* The Weather Card */}
      {weatherData && !loading && !error && (
        <WeatherCard weather={weatherData} unit={unit} />
      )}
    </div>
  );
}