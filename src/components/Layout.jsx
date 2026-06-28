import { Link, Outlet } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useUnit } from '../context/UnitContext';

export function Layout() {
  const { theme, toggleTheme } = useTheme();
  const { unit, toggleUnit } = useUnit();

  return (
    <div>
      {/* The Upgraded Solid Blue Navbar */}
      <header style={{ 
        display: 'flex', 
        flexWrap: 'wrap',
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '0.75rem 1.5rem', 
        backgroundColor: '#3b82f6', // Solid primary blue
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        marginBottom: '3rem',
        gap: '1rem'
      }}>
        
        {/* Left Side: Logo and Links */}
        <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <h1 style={{ margin: 0, fontSize: '1.25rem', color: 'white', lineHeight: '1.2', textAlign: 'center' }}>
            🌤️ Weather<br />Widget
          </h1>
          
          <Link to="/" style={{ textDecoration: 'none', color: 'white', fontWeight: '600' }}>
            Home
          </Link>
          <Link to="/favorites" style={{ textDecoration: 'none', color: 'white', fontWeight: '600' }}>
            Favorites
          </Link>
        </nav>

        {/* Right Side: Toggles */}
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={toggleUnit} style={{ backgroundColor: '#2563eb', color: 'white', boxShadow: 'none' }}>
            {unit === 'metric' ? '°C' : '°F'}
          </button>
          <button onClick={toggleTheme} style={{ backgroundColor: '#2563eb', color: 'white', boxShadow: 'none' }}>
            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
        </div>
      </header>
      
      {/* The main content area */}
      <main style={{ padding: '0 1rem' }}>
        <Outlet />
      </main>
    </div>
  );
}