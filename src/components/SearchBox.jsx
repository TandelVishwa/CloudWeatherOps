import { useEffect, useState } from "react";
import { searchLocation } from "../services/locationApi";

function SearchBox({ onSearch }) {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (city.length < 2) {
        setSuggestions([]);
        return;
      }

      const data = await searchLocation(city);
      setSuggestions(data);
    };

    const timer = setTimeout(fetchSuggestions, 300);

    return () => clearTimeout(timer);
  }, [city]);

  // Search when user clicks a suggestion
  const handleSelect = (place) => {
    setCity(`${place.name}, ${place.region}`);
    setSuggestions([]);

    // Search using latitude and longitude
    onSearch(`${place.lat},${place.lon}`);
  };

  // Search using typed city
  const handleSearch = () => {
    if (!city.trim()) return;

    setSuggestions([]);
    onSearch(city);
  };

  // Current Location
  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCity("Current Location");
        setSuggestions([]);

        onSearch(`${latitude},${longitude}`);
      },
      () => {
        alert("Unable to access your location.");
      }
    );
  };

  return (
    <div className="relative mt-8 w-full max-w-xl">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Search city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
          className="flex-1 rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
        />

        <button
          onClick={handleSearch}
          className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-700"
        >
          Search
        </button>

        <button
          onClick={handleCurrentLocation}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-white transition hover:bg-emerald-700"
          title="Use Current Location"
        >
          📍
        </button>
      </div>

      {suggestions.length > 0 && (
        <div className="absolute z-50 mt-2 max-h-72 w-full overflow-y-auto rounded-lg border border-slate-700 bg-slate-800 shadow-xl">
          {suggestions.map((place, index) => (
            <div
              key={index}
              onClick={() => handleSelect(place)}
              className="cursor-pointer border-b border-slate-700 px-4 py-3 text-white transition hover:bg-slate-700"
            >
              📍 {place.name}, {place.region}, {place.country}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchBox;