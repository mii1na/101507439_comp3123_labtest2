function WeatherCard({ weather }) {
  if (!weather) {
    return null;
  }

  return (
    <div className="weather-card">
      <h2>{weather.name}, {weather.sys.country}</h2>

      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt={weather.weather[0].description}
      />

      <h1>{Math.round(weather.main.temp)}°C</h1>

      <p>{weather.weather[0].description}</p>

      <div className="weather-details">
        <p>Feels like: {weather.main.feels_like}°C</p>
        <p>Min: {weather.main.temp_min}°C</p>
        <p>Max: {weather.main.temp_max}°C</p>
        <p>Humidity: {weather.main.humidity}%</p>
        <p>Pressure: {weather.main.pressure} hPa</p>
        <p>Wind speed: {weather.wind.speed} m/s</p>
        <p>Visibility: {weather.visibility / 1000} km</p>
        <p>Cloudiness: {weather.clouds.all}%</p>
        <p>Wind direction: {weather.wind.deg}°</p>
        <p>Latitude: {weather.coord.lat}</p>
        <p>Longitude: {weather.coord.lon}</p>
        <p>Condition: {weather.weather[0].main}</p>
      </div>
    </div>
  );
}

export default WeatherCard;