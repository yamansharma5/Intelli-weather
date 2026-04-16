import express from "express";
import { getWeatherAndSuggestion } from "../controllers/weather.controller.js";

const router = express.Router();

router.post("/weather", getWeatherAndSuggestion);

export default router;