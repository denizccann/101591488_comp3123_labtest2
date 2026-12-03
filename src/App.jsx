import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import { getWeatherByCity, searchSubject, searchResults$ } from "./services/weatherService";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch weather for a city and update state
  const fetchWeather = async (city) => {
    setLoading(true);
    setError("");
    try {
      const data = await getWeatherByCity(city);
      setWeather(data);
    } catch (err) {
      setError("City not found. Please try another city.");
    }
    setLoading(false);
  };

  // Load Toronto weather when the app first opens,
  // and subscribe to the RxJS search stream for live typing search
  useEffect(() => {
    fetchWeather("Toronto");

    const subscription = searchResults$.subscribe((data) => {
      if (data) {
        setWeather(data);
        setError("");
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Called by SearchBar on every key change -> pushes into the RxJS subject
  const handleType = (term) => {
    if (term.trim().length > 2) {
      searchSubject.next(term.trim());
    }
  };

  // Background theme changes based on the current weather condition
  const condition = weather ? weather.weather[0].main.toLowerCase() : "";

  return (
    <div className={"app theme-" + condition}>
      <h1>Weather App</h1>
      <SearchBar onSearch={fetchWeather} onType={handleType} />
      {loading && <p className="message">Loading...</p>}
      {error && <p className="message error">{error}</p>}
      <WeatherCard data={weather} />
    </div>
  );
}

export default App;
