# React Weather Widget Application

A responsive, feature-rich weather widget built with React that allows users to search for real-time weather data, view 5-day forecasts, and save favorite cities. 

## Features
- Search weather by City Name or user's Geolocation.
- View extended 5-day / 3-hour forecasts.
- Context-based Light & Dark mode themes.
- Toggle between Celsius (Metric) and Fahrenheit (Imperial).
- Persist favorite cities and user preferences using Local Storage.
- Fully routed using React Router (Search, Favorites, Details, 404).

## State Management Approach
For global state management, I chose to use the **Context API** in combination with custom hooks (`useTheme`, `useUnit`, `useFavorites`) and local storage. 
* **Why Context?** The global states in this application (Theme, Unit, Favorites) are strictly separated concerns that rarely update simultaneously. Context provides a lightweight, built-in solution to prevent prop-drilling without the boilerplate overhead of Redux.
* **Component State:** For isolated data like search inputs, loading spinners, and API responses, I utilized local `useState` within the respective components to keep the global contexts clean.

## How to Run Locally

1. Clone this repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file in the root directory and add your OpenWeatherMap API key:
   `VITE_WEATHER_API_KEY=your_api_key_here`
4. Run `npm run dev` to start the development server.
5. Open your browser to `http://localhost:5173`.

## How to Run Tests
This project uses Vitest and React Testing Library to test component rendering, user interactions, asynchronous API mocking, and conditional loading/error states.

1. Open your terminal.
2. Run `npm run test` to execute the test suite in watch mode.