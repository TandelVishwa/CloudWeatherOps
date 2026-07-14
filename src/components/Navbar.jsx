import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="flex items-center justify-between bg-slate-800 px-8 py-5 shadow-lg dark:bg-slate-800">

      <h1 className="text-3xl font-bold text-white">
        CloudWeatherOps
      </h1>

      <button
        onClick={toggleTheme}
        className="rounded-lg bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-600"
      >
        {theme === "dark" ? "☀ Light" : "🌙 Dark"}
      </button>

    </nav>
  );
}

export default Navbar;