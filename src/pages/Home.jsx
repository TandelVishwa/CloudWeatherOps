import { useState } from "react";
import Navbar from "../components/Navbar";
import SearchBox from "../components/SearchBox";
import WeatherCard from "../components/WeatherCard";
import Footer from "../components/Footer";
import { getWeather } from "../services/weatherApi";

function Home() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const searchWeather = async (city) => {
    if (!city) return;

    setLoading(true);

    try {
      const data = await getWeather(city);
      setWeather(data);
    } catch (error) {
      console.error(error);
      alert("Weather not found!");
    } finally {
      setLoading(false);
    }
  };

  return (
   <div className="min-h-screen bg-slate-100 text-slate-900 transition-all duration-300 dark:bg-slate-900 dark:text-white">
      <Navbar />

      <div className="flex flex-col items-center mt-12">
        <SearchBox onSearch={searchWeather} />

        {loading ? (
          <h2 className="mt-10 text-xl font-semibold">Loading...</h2>
        ) : (
          weather && <WeatherCard weather={weather} />
        )}
      </div>

      <Footer />
    </div>
  );
}

export default Home;