import axios from 'axios';

// Grab the API key we hid in the .env file in Step 1
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// 1. Function to fetch current weather by City Name
export const getWeatherByCity = async (cityName, unit = 'metric') => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: cityName,
        units: unit,
        appid: API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('City not found. Please try again.');
  }
};

// 2. Function to fetch current weather by Latitude & Longitude
export const getWeatherByCoords = async (lat, lon, unit = 'metric') => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        lat: lat,
        lon: lon,
        units: unit,
        appid: API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('Could not fetch weather for your location.');
  }
};

// 3. Helper function to ask the user's browser for their location
export const getUserLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject('Geolocation is not supported by your browser');
    } else {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        () => {
          reject('Unable to retrieve your location');
        }
      );
    }
  });
};

// 4. Function to fetch the 5-day forecast by City Name
export const getForecastByCity = async (cityName, unit = 'metric') => {
  try {
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: cityName,
        units: unit,
        appid: API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('Could not fetch forecast data.');
  }
};