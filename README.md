# Weather App - COMP3123 Lab Test 2

A simple React app that shows the current weather for any city. The user can search for a city and the app displays the temperature, weather condition, and other details fetched live from the API.

Student: Deniz Can (101591488)
Course: COMP3123 - Full Stack Development I

## API Used

OpenWeatherMap - Current Weather Data API
Endpoint: `https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API key}&units=metric`

A free API key from OpenWeatherMap is required. Put the key in `src/config.js` before running the app.

## Features

- Shows current weather for Toronto on first load
- Search by city name (Search button, or live search while typing)
- Weather icon from OpenWeatherMap for the current condition
- Background theme changes based on the weather condition (clear, clouds, rain, snow, thunderstorm)
- Displays: temperature, feels like, min/max temperature, humidity, pressure, wind speed and direction, cloudiness, visibility, sunrise, sunset, coordinates, and last updated time

## React Concepts Used

- useState for weather data, loading, and error state
- useEffect to fetch data on load and to subscribe to the search stream
- Props to pass data from App to SearchBar and WeatherCard components
- RxJS: the search input is connected to a Subject with debounceTime, distinctUntilChanged, and switchMap, so typing in the search box fetches weather automatically
- Axios for API calls

## Setup Steps

1. Clone the repository
2. Run `npm install`
3. Add your OpenWeatherMap API key in `src/config.js`
4. Run `npm run dev`
5. Open the local address shown in the terminal (usually http://localhost:5173)

## Screenshots

Toronto (default city on load):

![Toronto weather](screenshots/toronto.png)

Istanbul (city search):

![Istanbul weather](screenshots/istanbul.png)

API response:

![API response](screenshots/api-response.png)

## Notes

- Temperatures are shown in Celsius (units=metric).
- If the city name is wrong, the app shows a "City not found" message.
