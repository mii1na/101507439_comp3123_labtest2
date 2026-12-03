# COMP3123 Lab Test 2 - Weather App

## Project Description

A React weather application that allows users to search for different cities and view current weather information using the OpenWeatherMap API. The background color changes based on the weather conditions.

## Technologies Used

- ReactJS
- JavaScript (JSX)
- Vite
- CSS
- Axios
- RxJS
- Lucide React
- OpenWeatherMap API
- Vercel

## Features

- Search weather by city name
- Current temperature in Celsius
- Weather conditions and icons
- Minimum and maximum temperatures
- Humidity and pressure
- Wind speed and direction
- Visibility and cloud coverage
- Latitude and longitude
- Sunrise and sunset
- Sea-level and ground-level pressure
- Dynamic weather themes
- Responsive layout
- Error handling

## Installation and Setup

1. Clone the repository:

   git clone https://github.com/mii1na/101507439_comp3123_labtest2.git

2. Open the project directory:

   cd 101507439_comp3123_labtest2

3. Install dependencies:

   npm install

4. Create a `.env.local` file and add your API key:

   VITE_WEATHER_API_KEY=YOUR_API_KEY

5. Run the application:

   npm run dev

## API Used

OpenWeatherMap Current Weather API

https://openweathermap.org/current

Axios is used to fetch weather data, and RxJS is used to handle observable API responses.

## Screenshots

### Toronto Weather

Displays current weather information for Toronto, Canada.

![Toronto](screenshots/toronto.png)

### Tehran Weather

Displays current weather information for Tehran, Iran.

![Tehran](screenshots/tehran.png)

### Minab Weather

Displays current weather information for Minab, Iran.

![Minab](screenshots/minab.png)

### Sydney Weather

Displays current weather information for Sydney, Australia.

![Sydney](screenshots/sydney.png)

### Invalid City - Error Handling

Displays an error message when the user searches for an invalid city.

![Invalid City](screenshots/invalid-city.png)

### Postman API Testing

Shows the successful JSON response from the OpenWeatherMap API.

![Postman](screenshots/postman.png)

## Deployment

The application is hosted on Vercel.

Live Website:
https://101507439-comp3123-labtest2.vercel.app/

## GitHub Repository

https://github.com/mii1na/101507439_comp3123_labtest2

## Notes

- Temperatures are displayed in Celsius.
- Weather data is retrieved in real time.
- Background colors change based on weather conditions.
- Unavailable pressure values are displayed as N/A.
- The local API key file is excluded from GitHub.
- Vite environment variables are accessible in the deployed frontend.
