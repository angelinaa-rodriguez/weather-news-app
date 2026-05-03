import { useState, useCallback } from "react";
import { OPENWEATHER_API_KEY, OW_BASE } from "../utils/constants";

export default function useGeolocation() {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchByName = useCallback(async (query) => {
    const term = query.trim();
    if (!term) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `${OW_BASE}/geo/1.0/direct?q=${encodeURIComponent(
          term,
        )}&limit=1&appid=${OPENWEATHER_API_KEY}`,
      );
      const data = await res.json();
      if (!data.length) throw new Error("Location not found.");
      setLocation(data[0]);
    } catch (e) {
      setError(e.message || "Search failed.");
    } finally {
      setLoading(false);
    }
  }, []);

  const useBrowserLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported by this browser.");
      return;
    }
    setLoading(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lon } = pos.coords;
        try {
          const res = await fetch(
            `${OW_BASE}/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${OPENWEATHER_API_KEY}`,
          );
          const data = await res.json();
          setLocation(data[0] || { name: "Current Location", lat, lon });
        } catch {
          setLocation({ name: "Current Location", lat, lon });
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Couldn't get your location.");
        setLoading(false);
      },
    );
  }, []);

  return { location, loading, error, searchByName, useBrowserLocation };
}
