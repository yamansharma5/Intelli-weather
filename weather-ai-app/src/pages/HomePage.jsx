import { useForm } from "react-hook-form";
import { useState } from "react";
import WeatherCard from "../components/WeatherCard";


export default function HomePage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [weatherInfo, setWeatherInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [requestError, setRequestError] = useState("");


  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setRequestError("");

      const response = await fetch("http://localhost:5000/api/weather", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setWeatherInfo(null);
        setRequestError(result?.error || "Unable to fetch weather right now.");
        return;
      }

      setWeatherInfo(result);
      console.log(result);
    } catch (error) {
      setWeatherInfo(null);
      setRequestError("Network error. Please make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="grid gap-6 md:grid-cols-2 md:items-start">
        <div className="rounded-3xl border border-cyan-300/20 bg-slate-900/60 p-6 shadow-2xl shadow-cyan-500/10 backdrop-blur sm:p-8">
          <p className="mb-2 text-sm uppercase tracking-[0.2em] text-cyan-300">Forecast Assistant</p>
          <h2 className="mb-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Check weather and get outfit ideas instantly
          </h2>
          <p className="mb-8 text-slate-300">
            Enter your city and the app will show current conditions plus an AI powered clothing suggestion.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label htmlFor="city" className="mb-2 block text-sm font-medium text-slate-200">
                City Name
              </label>
              <input
                id="city"
                defaultValue="Jaipur"
                {...register("city", { required: true })}
                className="w-full rounded-xl border border-white/15 bg-slate-800/80 px-4 py-3 text-base text-white outline-none transition focus:border-cyan-300"
                placeholder="Type a city..."
              />
              {errors.city && <span className="mt-2 block text-sm text-rose-300">City is required</span>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-cyan-400 px-4 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Getting Weather..." : "Get Recommendation"}
            </button>
          </form>

          {requestError && (
            <p className="mt-4 rounded-lg border border-rose-300/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
              {requestError}
            </p>
          )}
        </div>

        <div className="md:pt-2">
          {weatherInfo ? (
            <WeatherCard weatherData={weatherInfo} />
          ) : (
            <div className="rounded-3xl border border-dashed border-white/20 bg-slate-900/40 p-8 text-center text-slate-300">
              Weather card will appear here after search.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}