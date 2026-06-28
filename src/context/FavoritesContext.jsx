import { createContext, useState, useEffect, useContext } from 'react';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  // 1. Load saved favorites from Local Storage, or start with an empty array
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('weather-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  // 2. Whenever favorites change, save the updated list to Local Storage
  useEffect(() => {
    localStorage.setItem('weather-favorites', JSON.stringify(favorites));
  }, [favorites]);

  // 3. Helper function to add a city
  const addFavorite = (cityName) => {
    if (!favorites.includes(cityName)) {
      setFavorites([...favorites, cityName]);
    }
  };

  // 4. Helper function to remove a city
  const removeFavorite = (cityName) => {
    setFavorites(favorites.filter((city) => city !== cityName));
  };

  // 5. Helper function to check if a city is already favorited
  const isFavorite = (cityName) => {
    return favorites.includes(cityName);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}