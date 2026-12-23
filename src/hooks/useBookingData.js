
import { useCallback, useEffect, useState } from "react";

export default function useBookingData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      // Simulate a slow network request.
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Simulate a failed request approximately 25% of the time.
      if (Math.random() < 0.25) {
        throw new Error("Unable to load booking information.");
      }

      const response = await fetch("/data/booking-data.json");

      if (!response.ok) {
        throw new Error("Could not retrieve booking information.");
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return { data, loading, error, retry: loadData };
}
