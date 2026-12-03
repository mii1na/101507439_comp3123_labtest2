import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import { getWeather } from './services/weatherService';
import './App.css';

function App() {
  const [city, setCity] = useState('Toronto');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const subscription = getWeather(city).subscribe({
      next: data => {
        setWeather(data);
        setLoading(false);
      },
      error: () => {
        setError('Unable to retrieve weather data.');
        setWeather(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [city]);

  function handleSearch(newCity) {
    if (newCity === city) {
      return;
    }

    setLoading(true);
    setError('');
    setWeather(null);
    setCity(newCity);
  }

  return (
    <div className="app">
      <h1>Weather App</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p>Loading weather...</p>}

      {error && <p className="error">{error}</p>}

      <WeatherCard weather={weather} />
    </div>
  );
}

export default App;``