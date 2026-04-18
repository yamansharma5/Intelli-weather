import { useForm } from "react-hook-form";
import { useState } from "react";
import WeatherCard from "../components/WeatherCard";


export default function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()
  const [weatherInfo, setWeatherInfo] = useState(null);


  const onSubmit = async (data) => {
    let response = await fetch("http://localhost:5000/api/weather", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });
    let result = await response.json();
    setWeatherInfo(result);
    console.log(result);
  }
  


  


  return (
    /* "handleSubmit" will validate your inputs before invoking "onSubmit" */
    <div className="flex flex-col items-center p-5 font-sans">
      <h1 className="text-4xl font-bold mb-5 text-white">Weather AI</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="mb-5">

        <input defaultValue="Jaipur" {...register("city")} className="p-2 text-base border-2 border-gray-300 rounded-md mr-2" />



        {/* errors will return when field validation fails  */}
        {errors.exampleRequired && <span>This field is required</span>}


        <input type="submit" className="p-2 px-4 text-base bg-blue-500 text-white border-none rounded-md cursor-pointer" />
      </form>
      {weatherInfo && <WeatherCard weatherData={weatherInfo} />}
    </div>
  )
}