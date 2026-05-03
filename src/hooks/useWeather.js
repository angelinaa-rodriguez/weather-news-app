import { useState, useEffect } from "react";
import { OPENWEATHER_API_KEY, OW_BASE } from "../utils/constants";

export default function useWeather(coords) {
  const [current, setCurrent] = useState(null);
  const [hourly, setHourly] = useState(null);
  const [daily, setDaily] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const lat = coords?.lat;
  const lon = coords?.lon;

  useEffect(() => {
    if (lat == null || lon == null) return;

    let cancelled = false;
    setLoading(true);
    setError("");

    async function load() {
      try {
        const curRes = await fetch(
          `${OW_BASE}/data/2.5/weather?lat=${lat}&lon=${lon}&units=imperial&appid=${OPENWEATHER_API_KEY}`,
        );
        const cur = await curRes.json();
        if (cur.cod && String(cur.cod) !== "200") throw new Error(cur.message);

        const fcRes = await fetch(
          `${OW_BASE}/data/2.5/forecast?lat=${lat}&lon=${lon}&units=imperial&appid=${OPENWEATHER_API_KEY}`,
        );
        const fc = await fcRes.json();
        if (fc.cod && String(fc.cod) !== "200") throw new Error(fc.message);

        const nextHours = (fc.list || []).slice(0, 8);

        const dailyRes = await fetch(
          `${OW_BASE}/data/2.5/forecast/daily?lat=${lat}&lon=${lon}&cnt=7&units=imperial&appid=${OPENWEATHER_API_KEY}`,
        );
        const dailyData = await dailyRes.json();
        if (dailyData.cod && String(dailyData.cod) !== "200") throw new Error(dailyData.message);

        const days = (dailyData.list || []).map((d) => ({
          date: new Date(d.dt * 1000).toISOString().slice(0, 10),
          dt: d.dt,
          min: d.temp.min,
          max: d.temp.max,
          icon: d.weather[0].icon,
          desc: d.weather[0].description,
        }));

        if (cancelled) return;
        setCurrent(cur);
        setHourly(nextHours);
        setDaily(days);
      } catch (e) {
        if (!cancelled) setError(e.message || "Failed to load weather.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [lat, lon]);

  return { current, hourly, daily, loading, error };
}
