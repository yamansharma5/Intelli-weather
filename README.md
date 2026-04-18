# Intelli-Weather
 This isn't just another weather app; it's your personal fashion assistant that gives you clothing recommendations based on the real-time weather conditions in your city.

Built with a React frontend and a Node.js backend, Intelli-Weather combines live weather data from WeatherAPI with the power of OpenAI to give you smart, practical, and stylish outfit suggestions.

## Features

-   **Real-Time Weather Data:** Get up-to-the-minute weather information for any city in the world.
-   **AI-Powered Fashion Advice:** Receive intelligent clothing recommendations tailored to the current temperature, humidity, and weather conditions.
-   **Sleek, Modern UI:** A clean and intuitive interface built with React and styled with Tailwind CSS.


## Tech Stack

-   **Frontend:** React, Vite, Tailwind CSS, react-hook-form
-   **Backend:** Node.js, Express.js
-   **APIs:** WeatherAPI, OpenAI

## Getting Started

Ready to run Intelli-Weather on your local machine? Here’s how you can get it set up.


```
WEATHER_API_KEY=your_weather_api_key
OPENAI_API_KEY=your_openai_api_key
PORT=5000
```

Replace `your_weather_api_key` and `your_openai_api_key` with your actual API keys.

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yamansharma5/Intelli-weather.git
    cd Intelli-weather
    ```

2.  **Set up the Backend:**
    ```bash
    cd Backend
    npm install
    npm start
    ```
    The backend server should now be running on `http://localhost:5000`.

3.  **Set up the Frontend:**
    In a new terminal window:
    ```bash
    cd weather-ai-app
    npm install
    npm run dev
    ```
    The frontend development server will start, and you can view the app in your browser at `http://localhost:5173` (or another port if 5173 is busy).

Made by Yaman Sharma

