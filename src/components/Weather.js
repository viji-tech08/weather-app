
import React, { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
  
  console.log("API KEY loaded:", Boolean(API_KEY));
console.log("API KEY length:", API_KEY?.length);
  

  const getWeather = async (e) => {
    e.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    if (!API_KEY) {
      setError("API key is missing. Please check your .env file.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`
      );

      setWeather(response.data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError("City not found. Please enter a valid city name.");
      } else if (err.response?.status === 401) {
        setError("Invalid API key or API key not activated yet.");
      } else {
        setError("Something went wrong. Please check your internet connection.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="weather-container">
      <section className="weather-card">
        <h1>Weather Report</h1>
        <p className="subtitle">
          Check the current weather of any city
        </p>

        <form onSubmit={getWeather} className="search-form">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        {weather && (
          <section className="weather-result">
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt={weather.weather[0].description}
            />

            <h3>{Math.round(weather.main.temp)}°C</h3>

            <p className="description">
              {weather.weather[0].description}
            </p>

            <div className="weather-details">
              <div>
                <span>💧</span>
                <p>Humidity</p>
                <strong>{weather.main.humidity}%</strong>
              </div>

              <div>
                <span>🌬️</span>
                <p>Wind Speed</p>
                <strong>{weather.wind.speed} m/s</strong>
              </div>

              <div>
                <span>🌡️</span>
                <p>Feels Like</p>
                <strong>
                  {Math.round(weather.main.feels_like)}°C
                </strong>
              </div>

              <div>
                <span>📊</span>
                <p>Pressure</p>
                <strong>{weather.main.pressure} hPa</strong>
              </div>
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

export default Weather;