import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Home } from './Home';
import { UnitProvider } from '../context/UnitContext';
import { FavoritesProvider } from '../context/FavoritesContext';
import { BrowserRouter } from 'react-router-dom';
import { getWeatherByCity } from '../services/weatherApi';

// 1. Mock the entire API module so we don't make real network requests
vi.mock('../services/weatherApi', () => ({
  getWeatherByCity: vi.fn(),
  getUserLocation: vi.fn(),
  getWeatherByCoords: vi.fn(),
}));

// 2. Create a Wrapper component containing all our required Contexts
const AllTheProviders = ({ children }) => (
  <UnitProvider>
    <FavoritesProvider>
      <BrowserRouter>
        {children}
      </BrowserRouter>
    </FavoritesProvider>
  </UnitProvider>
);

describe('Home Component', () => {
  
  it('renders the search bar initially', () => {
    render(<Home />, { wrapper: AllTheProviders });
    expect(screen.getByPlaceholderText(/enter a city name/i)).toBeInTheDocument();
  });

  it('shows loading state and weather data on successful search', async () => {
    // Setup a fake successful response from our mocked API
    const mockData = {
      name: 'London',
      weather: [{ description: 'clear sky', icon: '01d' }],
      main: { temp: 20, humidity: 50 },
      wind: { speed: 5 }
    };
    getWeatherByCity.mockResolvedValueOnce(mockData);

    render(<Home />, { wrapper: AllTheProviders });

    // Simulate user typing "London"
    const input = screen.getByPlaceholderText(/enter a city name/i);
    fireEvent.change(input, { target: { value: 'London' } });

    // Simulate clicking the Search button
    const button = screen.getByRole('button', { name: /search/i });
    fireEvent.click(button);

    // Verify loading state appears
    expect(screen.getByText(/Loading weather data/i)).toBeInTheDocument();

    // Wait for the async API call to finish and check if the card renders
    await waitFor(() => {
      expect(screen.getByText('London')).toBeInTheDocument();
      expect(screen.getByText(/clear sky/i)).toBeInTheDocument();
    });
  });

  it('shows an error message when city is not found', async () => {
    // Setup a fake failed response
    getWeatherByCity.mockRejectedValueOnce(new Error('City not found. Please try again.'));

    render(<Home />, { wrapper: AllTheProviders });

    const input = screen.getByPlaceholderText(/enter a city name/i);
    fireEvent.change(input, { target: { value: 'FakeCity' } });
    
    const button = screen.getByRole('button', { name: /search/i });
    fireEvent.click(button);

    // Wait for the error message to appear on screen
    await waitFor(() => {
      expect(screen.getByText(/City not found/i)).toBeInTheDocument();
    });
  });
});