import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getWeatherByCity, getForecastByCity } from '../services/weatherApi';
import { useUnit } from '../context/UnitContext';
import { WeatherCard } from '../components/WeatherCard';

export function CityDetails() {
  const { cityName } = useParams(); // Grabs the city from the URL
  const { unit } = useUnit();
  
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCityData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch both current weather and forecast at the same time
        const [weatherData, forecastData] = await Promise.all([
          getWeatherByCity(cityName, unit),
          getForecastByCity(cityName, unit)
        ]);
        
        setCurrentWeather(weatherData);
        // The API returns data in 3-hour blocks (40 items). Let's just grab the next 5 blocks for a quick preview.
        setForecast(forecastData.list.slice(0, 5)); 
      } catch (err) {
        setError("Could not find data for this city. Please check the spelling.");
      } finally {
        setLoading(false);
      }
    };

    fetchCityData();
  }, [cityName, unit]); // Re-run if the URL changes or units change

  if (loading) return <h2 style={{ textAlign: 'center' }}>Loading details for {cityName}...</h2>;
  
  if (error) return (
    <div style={{ textAlign: 'center' }}>
      <h2 style={{ color: 'red' }}>{error}</h2>
      <Link to="/">Go back home</Link>
    </div>
  );

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#3b82f6' }}>&larr; Back to Search</Link>
      
      {/* Reusing our trusty WeatherCard for the current weather */}
      {currentWeather && <WeatherCard weather={currentWeather} unit={unit} />}

      <h3 style={{ marginTop: '3rem', borderBottom: '1px solid #ccc', paddingBottom: '0.5rem' }}>
        Upcoming Forecast (3-Hour Intervals)
      </h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
        {forecast && forecast.map((block, index) => (
          <div key={index} className="card" style={{ textAlign: 'center', padding: '1rem' }}>
            <p style={{ margin: '0', fontSize: '0.875rem', color: 'gray' }}>
              {/* Convert the API timestamp to a readable time */}
              {new Date(block.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
            <img 
              src={`https://openweathermap.org/img/wn/${block.weather[0].icon}.png`} 
              alt="icon" 
              style={{ width: '50px' }}
            />
            <p style={{ margin: '0', fontWeight: 'bold' }}>
              {Math.round(block.main.temp)}{unit === 'metric' ? '°C' : '°F'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}