
import { useCallback, useEffect, useState } from "react";
import { fetchBookingData } from "../services/bookingService";

export default function useBookingData() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    setStatus("loading");
    setError("");

    try {
      const result = await fetchBookingData();

      setData(result);
      setStatus("success");
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    data,
    status,
    error,
    retry: loadData,
    isLoading: status === "loading",
    hasError: status === "error",
    isReady: status === "success",
  };
}
