import { createContext, useState, useEffect, useContext } from 'react';

// 1. Create the Context
const ThemeContext = createContext();

// 2. Create the Provider Component
export function ThemeProvider({ children }) {
  // Initialize state from localStorage, or default to 'light'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('app-theme') || 'light';
  });

  // Whenever the theme changes, save it to localStorage and update the <body> class
  useEffect(() => {
    localStorage.setItem('app-theme', theme);
    // This allows us to use CSS variables for global styling later
    document.body.className = theme; 
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Create a Custom Hook for easy access
export function useTheme() {
  return useContext(ThemeContext);
}