import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export const searchLocation = async (text) => {
  if (!text) return [];

  try {
    const response = await axios.get(
      "https://api.weatherapi.com/v1/search.json",
      {
        params: {
          key: API_KEY,
          q: text,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error(error);
    return [];
  }
};