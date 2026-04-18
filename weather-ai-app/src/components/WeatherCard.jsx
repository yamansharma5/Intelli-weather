import React from 'react';

const WeatherCard = ({ weatherData }) => {
  // Keep fallback values so UI stays stable even if response is partial.
  const data = weatherData?.weather || {
    city: 'City Name',
    temp: 25,
    humidity: 60,
    condition: 'Sunny',
    wind: 5,
    feelsLike: 26,
  };

  const suggestion = weatherData?.suggestion || "No suggestion available.";

  return (
    <article className="rounded-3xl border border-white/15 bg-gradient-to-br from-sky-500 via-cyan-500 to-blue-700 p-6 text-white shadow-2xl sm:p-8">
      <p className="mb-2 text-xs uppercase tracking-[0.2em] text-cyan-100/90">Current Weather</p>
      <h3 className="text-3xl font-bold">{data.city}</h3>

      <div className="my-5 flex items-end justify-between gap-4">
        <p className="text-6xl font-extrabold leading-none">{Math.round(data.temp)}°C</p>
        <p className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium capitalize">
          {data.condition}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl bg-white/15 p-3">
          <p className="text-xs uppercase tracking-wide text-cyan-100/90">Humidity</p>
          <p className="mt-1 text-lg font-semibold">{data.humidity}%</p>
        </div>
        <div className="rounded-xl bg-white/15 p-3">
          <p className="text-xs uppercase tracking-wide text-cyan-100/90">Wind</p>
          <p className="mt-1 text-lg font-semibold">{data.wind} kph</p>
        </div>
        <div className="rounded-xl bg-white/15 p-3">
          <p className="text-xs uppercase tracking-wide text-cyan-100/90">Feels Like</p>
          <p className="mt-1 text-lg font-semibold">{Math.round(data.feelsLike)}°C</p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-slate-950/25 p-4">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-cyan-100">Style Suggestion</p>
        <p className="text-sm leading-relaxed text-cyan-50 whitespace-pre-line">{suggestion}</p>
      </div>
    </article>
  );
};

export default WeatherCard;
