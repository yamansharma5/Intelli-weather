import { getWeatherByCity } from "../services/weather.service.js";
import { getClothingSuggestion } from "../services/openai.service.js";

export const getWeatherAndSuggestion = async (req, res) => {
  try {
    const { city } = req.body;

    if (!city) {
      return res.status(400).json({ error: "City is required" });
    }

    const weather = await getWeatherByCity(city);
    const suggestion = await getClothingSuggestion(weather);

    res.json({
      weather,
      suggestion,
    });

  } catch (err) {
    console.error("ERROR:", err.response?.data || err.message);

  res.status(500).json({
    error: "Failed",
    debug: err.response?.data || err.message
    });
  }
};