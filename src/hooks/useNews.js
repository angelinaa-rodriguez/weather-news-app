import { useState, useEffect } from "react";
import { NYT_API_KEY, NYT_BASE } from "../utils/constants";

export default function useNews(period = 1) {
  const [stories, setStories] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    async function load() {
      try {
        const res = await fetch(
          `${NYT_BASE}/viewed/${period}.json?api-key=${NYT_API_KEY}`,
        );
        const data = await res.json();
        if (data.fault) throw new Error(data.fault.faultstring);
        if (cancelled) return;
        setStories(data.results || []);
      } catch (e) {
        if (!cancelled) setError(e.message || "Failed to load news.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [period]);

  return { stories, loading, error };
}
