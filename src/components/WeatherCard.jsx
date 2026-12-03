import {
  Thermometer,
  ThermometerSnowflake,
  ThermometerSun,
  Droplets,
  Gauge,
  Wind,
  Eye,
  Cloud,
  Compass,
  MapPin,
  Sunrise,
  Sunset
} from 'lucide-react';

function WeatherCard({ weather }) {
  if (!weather) {
    return null;
  }

  function formatTime(timestamp) {
    return new Date(
      (timestamp + weather.timezone) * 1000
    ).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'UTC'
    });
  }

  const details = [
    {
      icon: Thermometer,
      label: 'Feels Like',
      value: `${weather.main.feels_like}°C`
    },
    {
      icon: ThermometerSnowflake,
      label: 'Min Temperature',
      value: `${weather.main.temp_min}°C`
    },
    {
      icon: ThermometerSun,
      label: 'Max Temperature',
      value: `${weather.main.temp_max}°C`
    },
    {
      icon: Droplets,
      label: 'Humidity',
      value: `${weather.main.humidity}%`
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: `${weather.main.pressure} hPa`
    },
    {
      icon: Wind,
      label: 'Wind Speed',
      value: `${weather.wind.speed} m/s`
    },
    {
      icon: Eye,
      label: 'Visibility',
      value: `${weather.visibility / 1000} km`
    },
    {
      icon: Cloud,
      label: 'Cloudiness',
      value: `${weather.clouds.all}%`
    },
    {
      icon: Compass,
      label: 'Wind Direction',
      value: `${weather.wind.deg}°`
    },
    {
      icon: MapPin,
      label: 'Latitude',
      value: weather.coord.lat
    },
    {
      icon: MapPin,
      label: 'Longitude',
      value: weather.coord.lon
    },
    {
      icon: Cloud,
      label: 'Condition',
      value: weather.weather[0].main
    },
    {
      icon: Sunrise,
      label: 'Sunrise',
      value: formatTime(weather.sys.sunrise)
    },
    {
      icon: Sunset,
      label: 'Sunset',
      value: formatTime(weather.sys.sunset)
    },
    {
      icon: Gauge,
      label: 'Sea Level',
      value: weather.main.sea_level
        ? `${weather.main.sea_level} hPa`
        : 'N/A'
    },
    {
      icon: Gauge,
      label: 'Ground Level',
      value: weather.main.grnd_level
        ? `${weather.main.grnd_level} hPa`
        : 'N/A'
    }
  ];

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
        {details.map(({ icon: Icon, label, value }) => (
          <div className="detail-card" key={label}>
            <Icon size={23} />
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeatherCard;