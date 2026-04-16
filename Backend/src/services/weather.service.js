import axios from "axios";
import "dotenv/config";

export const getWeatherByCity = async (city) => {
  const res = await axios.get(
    "https://api.weatherapi.com/v1/current.json",
    {
      params: {
        key: process.env.WEATHER_API_KEY,
        q: city,
      },
    }
  );

  const data = res.data;

  return {
    city: data.location.name,
    temp: data.current.temp_c,
    feelsLike: data.current.feelslike_c,
    condition: data.current.condition.text,
    humidity: data.current.humidity,
    wind: data.current.wind_kph,
  };
};