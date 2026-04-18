import React from 'react';

const WeatherCard = ({ weatherData }) => {
  // Placeholder data for UI design if no actual data is passed
  const data = weatherData.weather || {
    city: 'City Name',
    temp: 25,
    humidity: 60,
    condition: 'Sunny',
    wind: 5,
    feelsLike: 26,
  };

  const suggestion = weatherData.suggestion || "No suggestion available.";

  return (
    <div className="bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl shadow-lg text-white p-8 text-center max-w-md mx-auto font-sans">
      <h2 className="text-3xl font-bold mb-2">{data.city}</h2>
      <div className="flex items-center justify-center mb-4">
        <p className="text-5xl font-bold mx-4">{Math.round(data.temp)}°C</p>
      </div>
      <p className="capitalize text-xl mb-4">{data.condition}</p>
      <div className="flex justify-around text-base mb-4">
        <div>
          <p>Humidity</p>
          <p>{data.humidity}%</p>
        </div>
        <div>
          <p>Wind Speed</p>
          <p>{data.wind} m/s</p>
        </div>
        <div>
          <p>Feels Like</p>
          <p>{Math.round(data.feelsLike)}°C</p>
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-bold mb-2">Fashion Suggestion</h3>
        <p>{suggestion}</p>
      </div>
    </div>
  );
};

export default WeatherCard;
