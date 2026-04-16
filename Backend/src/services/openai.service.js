import axios from "axios";

import "dotenv/config";
export const getClothingSuggestion = async (weather) => {
  const prompt = `
  You are a smart fashion assistant.

  Weather:
  Temp: ${weather.temp}°C
  Feels Like: ${weather.feelsLike}°C
  Condition: ${weather.condition}
  Humidity: ${weather.humidity}%
  Wind: ${weather.wind} m/s

  Give:
  - Top wear
  - Bottom wear
  - Footwear
  - Accessories

  Keep it short and practical.
  `;

  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    },
    {
      headers: {
         Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data.choices[0].message.content;
};