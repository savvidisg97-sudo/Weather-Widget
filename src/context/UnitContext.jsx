import { createContext, useState, useEffect, useContext } from 'react';

const UnitContext = createContext();

export function UnitProvider({ children }) {
  const [unit, setUnit] = useState(() => {
    return localStorage.getItem('app-unit') || 'metric'; // 'metric' = Celsius, 'imperial' = Fahrenheit
  });

  useEffect(() => {
    localStorage.setItem('app-unit', unit);
  }, [unit]);

  const toggleUnit = () => {
    setUnit((prevUnit) => (prevUnit === 'metric' ? 'imperial' : 'metric'));
  };

  return (
    <UnitContext.Provider value={{ unit, toggleUnit }}>
      {children}
    </UnitContext.Provider>
  );
}

export function useUnit() {
  return useContext(UnitContext);
}