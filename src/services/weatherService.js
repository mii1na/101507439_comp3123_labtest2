import axios from 'axios';
import { defer, map } from 'rxjs';

const API_URL = 'https://api.openweathermap.org/data/2.5/weather';
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export function getWeather(city) {
  return defer(() =>
    axios.get(API_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric'
      }
    })
  ).pipe(
    map(response => response.data)
  );
}