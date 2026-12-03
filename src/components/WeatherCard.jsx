// Displays all the weather information received from the API.
// The weather object is passed from App as a prop.
function WeatherCard({ data }) {
  if (!data) {
    return null;
  }

  const w = data.weather[0];
  const iconUrl = "https://openweathermap.org/img/wn/" + w.icon + "@2x.png";

  const formatTime = (unix) =>
    new Date(unix * 1000).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="weather-card">
      <h2>
        {data.name}, {data.sys.country}
      </h2>
      <p className="coords">
        Lat: {data.coord.lat} | Lon: {data.coord.lon}
      </p>

      <div className="main-info">
        <img src={iconUrl} alt={w.description} />
        <div>
          <p className="temp">{Math.round(data.main.temp)}°C</p>
          <p className="condition">{w.main}</p>
          <p className="description">{w.description}</p>
        </div>
      </div>

      <div className="details">
        <div className="detail">
          <span>Feels Like</span>
          <strong>{Math.round(data.main.feels_like)}°C</strong>
        </div>
        <div className="detail">
          <span>Min Temp</span>
          <strong>{Math.round(data.main.temp_min)}°C</strong>
        </div>
        <div className="detail">
          <span>Max Temp</span>
          <strong>{Math.round(data.main.temp_max)}°C</strong>
        </div>
        <div className="detail">
          <span>Humidity</span>
          <strong>{data.main.humidity}%</strong>
        </div>
        <div className="detail">
          <span>Pressure</span>
          <strong>{data.main.pressure} hPa</strong>
        </div>
        <div className="detail">
          <span>Wind</span>
          <strong>
            {data.wind.speed} m/s ({data.wind.deg}°)
          </strong>
        </div>
        <div className="detail">
          <span>Clouds</span>
          <strong>{data.clouds.all}%</strong>
        </div>
        <div className="detail">
          <span>Visibility</span>
          <strong>{(data.visibility / 1000).toFixed(1)} km</strong>
        </div>
        <div className="detail">
          <span>Sunrise</span>
          <strong>{formatTime(data.sys.sunrise)}</strong>
        </div>
        <div className="detail">
          <span>Sunset</span>
          <strong>{formatTime(data.sys.sunset)}</strong>
        </div>
      </div>

      <p className="updated">
        Last updated: {new Date(data.dt * 1000).toLocaleString()}
      </p>
    </div>
  );
}

export default WeatherCard;
