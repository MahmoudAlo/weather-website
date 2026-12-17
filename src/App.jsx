
import { useEffect, useState } from "react";
import axios from "axios";
import moment from "moment";

import "moment/locale/ar";

import { useTranslation } from "react-i18next";

const cities = [
  { id: "aleppo", lat: 36.20124, lon: 37.16117 },
  { id: "damascus", lat: 33.5102, lon: 36.29128 },
  { id: "homs", lat: 34.72405, lon: 36.72559 },
  { id: "latakia", lat: 35.53125, lon: 35.79088 },
  { id: "istanbul", lat: 41.0082, lon: 28.9784 },
  { id: "cairo", lat: 30.0444, lon: 31.2357 },
  { id: "riyadh", lat: 24.7136, lon: 46.6753 },
  { id: "mecca", lat: 21.4225, lon: 39.8262 },
  { id: "beirut", lat: 33.8938, lon: 35.5018 },
  { id: "amman", lat: 31.9454, lon: 35.9284 },
  { id: "jerusalem", lat: 31.7683, lon: 35.2137 },
  { id: "baghdad", lat: 33.3152, lon: 44.3661 },
  { id: "erbil", lat: 36.1911, lon: 44.0092 },
  { id: "medina", lat: 24.4709, lon: 39.61 }
];

function App() {
  const { t, i18n } = useTranslation();

  const [selectedCity, setSelectedCity] = useState("aleppo");

  const [temp, setTemp] = useState({
    name: null,
    description: "",
    max: null,
    min: null,
    icon: null,
    windSpeed: null,
    humidity: null
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const isArabic = i18n.language.startsWith("ar");

  function toggleLanguage() {
    i18n.changeLanguage(isArabic ? "en" : "ar");
  }

  useEffect(() => {
    let ignore = false;

    async function getWeather() {
      try {
        setLoading(true);
        setError(false);

        const city = cities.find(
          (item) => item.id === selectedCity
        );

        const response = await axios.get(
          "https://api.openweathermap.org/data/2.5/weather",
          {
            params: {
              lat: city.lat,
              lon: city.lon,
              appid: import.meta.env.VITE_WEATHER_API_KEY,
              units: "metric",
              lang: i18n.language
            }
          }
        );

        if (ignore) return;

        const data = response.data;

        setTemp({
          name: Math.round(data.main.temp),
          description: data.weather[0].description,
          max: Math.round(data.main.temp_max),
          min: Math.round(data.main.temp_min),
          icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
          windSpeed: Math.round(data.wind.speed * 3.6),
          humidity: data.main.humidity
        });

      } catch (err) {
        if (!ignore) {
          console.log(err);
          setError(true);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    getWeather();

    return () => {
      ignore = true;
    };
  }, [selectedCity, i18n.language]);

  const date = moment()
    .locale(isArabic ? "ar" : "en")
    .format("LL");

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={i18n.language}
      className="min-h-screen bg-[#0F172A] px-4 py-8 sm:px-6 sm:py-12"
    >

      <div className="w-full max-w-3xl mx-auto">

        {/* Header */}
        <header className="flex flex-col-reverse sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">

          <div className="w-full sm:w-auto flex flex-col gap-2">

            <label
              htmlFor="city"
              className="text-[#94A3B8] text-sm"
            >
              {t("selectCity")}
            </label>

            <select
              id="city"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full sm:w-56 bg-[#334155] text-white rounded-lg p-3 outline-none border border-[#475569] focus:border-[#38BDF8] cursor-pointer"
            >
              {cities.map((city) => (
                <option key={city.id} value={city.id}>
                  {t(`cities.${city.id}`)}
                </option>
              ))}
            </select>

          </div>

          <button
            onClick={toggleLanguage}
            className="self-end sm:self-auto text-[#38BDF8] bg-[#334155] px-5 py-2.5 rounded-lg hover:bg-[#485b76] transition"
          >
            {t("language")}
          </button>

        </header>

        {/* Weather Card */}
        <section className="bg-[#1E293B] w-full rounded-2xl shadow-xl p-4 sm:p-6 md:p-8 text-white">

          {/* City and Date */}
          <div className="flex flex-wrap items-end gap-3 sm:gap-5 mb-5">

            <h1 className="text-3xl sm:text-4xl font-bold">
              {t(`cities.${selectedCity}`)}
            </h1>

            <p className="text-[#94A3B8] text-sm sm:text-base">
              {date}
            </p>

          </div>

          <hr className="border-[#475569] mb-6" />

          {loading ? (

            <p className="text-center text-[#94A3B8] py-12">
              {t("loading")}
            </p>

          ) : error ? (

            <p className="text-center text-red-400 py-12">
              {t("error")}
            </p>

          ) : (

            <>
              {/* Main Weather */}
              <div className="flex justify-between items-center gap-3 sm:gap-6">

                <div className="min-w-0">

                  <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold">
                    {temp.name}°C
                  </h2>

                  <p className="text-[#94A3B8] text-base sm:text-xl mt-3 capitalize">
                    {temp.description}
                  </p>

                </div>

                <img
                  src={temp.icon}
                  alt={temp.description}
                  className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 object-contain shrink-0"
                />

              </div>

              {/* Weather Details */}
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-8 sm:mt-12">

                <WeatherItem
                  title={t("minTemp")}
                  value={`${temp.min}°C`}
                />

                <WeatherItem
                  title={t("maxTemp")}
                  value={`${temp.max}°C`}
                />

                <WeatherItem
                  title={t("windSpeed")}
                  value={`${temp.windSpeed} km/h`}
                />

                <WeatherItem
                  title={t("humidity")}
                  value={`${temp.humidity}%`}
                />

              </div>
            </>

          )}

        </section>

      </div>

    </main>
  );
}

function WeatherItem({ title, value }) {
  return (
    <div className="bg-[#334155] rounded-xl p-3 sm:p-4 text-center min-w-0">

      <p className="text-[#CBD5E1] text-xs sm:text-sm min-h-9 flex items-center justify-center">
        {title}
      </p>

      <p className="text-white text-lg sm:text-xl md:text-2xl font-bold mt-2 break-words">
        {value}
      </p>

    </div>
  );
}

export default App;
