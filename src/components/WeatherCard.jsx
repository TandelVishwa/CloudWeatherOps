function WeatherCard({ weather }) {
  return (
    <div className="mt-10 w-full max-w-md rounded-2xl border border-slate-700 bg-slate-800 p-6 shadow-2xl">

      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-100">
          {weather.location.name}
        </h2>

        <p className="mt-1 text-slate-300">
          {weather.location.region}, {weather.location.country}
        </p>

        <p className="mt-1 text-sm text-slate-400">
          {weather.location.localtime}
        </p>

        <img
          src={weather.current.condition.icon}
          alt="Weather Icon"
          className="mx-auto mt-4 h-20 w-20"
        />

        <h1 className="text-6xl font-bold text-slate-100">
          {weather.current.temp_c}°C
        </h1>

        <p className="mt-2 text-lg text-slate-300">
          {weather.current.condition.text}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4">

        <div className="rounded-xl bg-slate-700 p-3">
          <p className="text-sm text-slate-400">Humidity</p>
          <p className="text-lg font-semibold text-slate-100">
            💧 {weather.current.humidity}%
          </p>
        </div>

        <div className="rounded-xl bg-slate-700 p-3">
          <p className="text-sm text-slate-400">Wind</p>
          <p className="text-lg font-semibold text-slate-100">
            💨 {weather.current.wind_kph} km/h
          </p>
        </div>

        <div className="rounded-xl bg-slate-700 p-3">
          <p className="text-sm text-slate-400">Feels Like</p>
          <p className="text-lg font-semibold text-slate-100">
            🌡 {weather.current.feelslike_c}°C
          </p>
        </div>

        <div className="rounded-xl bg-slate-700 p-3">
          <p className="text-sm text-slate-400">Cloud</p>
          <p className="text-lg font-semibold text-slate-100">
            ☁ {weather.current.cloud}%
          </p>
        </div>

        <div className="rounded-xl bg-slate-700 p-3">
          <p className="text-sm text-slate-400">Pressure</p>
          <p className="text-lg font-semibold text-slate-100">
            📊 {weather.current.pressure_mb} mb
          </p>
        </div>

        <div className="rounded-xl bg-slate-700 p-3">
          <p className="text-sm text-slate-400">Visibility</p>
          <p className="text-lg font-semibold text-slate-100">
            👁 {weather.current.vis_km} km
          </p>
        </div>

        <div className="rounded-xl bg-slate-700 p-3">
          <p className="text-sm text-slate-400">UV Index</p>
          <p className="text-lg font-semibold text-slate-100">
            ☀ {weather.current.uv}
          </p>
        </div>

        <div className="rounded-xl bg-slate-700 p-3">
          <p className="text-sm text-slate-400">Wind Direction</p>
          <p className="text-lg font-semibold text-slate-100">
            🧭 {weather.current.wind_dir}
          </p>
        </div>

      </div>
    </div>
  );
}

export default WeatherCard;