import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Favorites } from './pages/Favorites';
import { CityDetails } from './pages/CityDetails';
import { NotFound } from './pages/NotFound';

import { ThemeProvider } from './context/ThemeContext';
import { UnitProvider } from './context/UnitContext';
import { FavoritesProvider } from './context/FavoritesContext'; // <-- NEW IMPORT

function App() {
  return (
    <ThemeProvider>
      <UnitProvider>
        <FavoritesProvider> {/* <-- NEW WRAPPER */}
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="favorites" element={<Favorites />} />
                <Route path="city/:cityName" element={<CityDetails />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </FavoritesProvider>
      </UnitProvider>
    </ThemeProvider>
  );
}

export default App;