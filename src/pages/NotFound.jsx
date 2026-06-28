import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
      <h1 style={{ fontSize: '4rem', margin: '0' }}>404</h1>
      <h2>Page Not Found</h2>
      <p style={{ color: 'gray', marginBottom: '2rem' }}>
        Oops! It looks like this page was blown away by the wind.
      </p>
      <Link to="/" style={{ padding: '0.75rem 1.5rem', backgroundColor: '#3b82f6', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
        Take me Home
      </Link>
    </div>
  );
}