import { useEffect, useState, useRef, useCallback } from "react";
import axiosInstance from "@/api/axiosInstance";

type ParseStatus = "not_started" | "in_progress" | "complete" | "failed";

interface UseParseStatusResult {
  status: ParseStatus;
  error: string;
  loading: boolean;
  refresh: () => void; // Allows UI to manually re-check status
}

export default function useParseStatus(polling: boolean = true): UseParseStatusResult {
  const [status, setStatus] = useState<ParseStatus>("not_started");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const retryCountRef = useRef(0); // ✅ Tracks number of polling attempts
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const abortRef = useRef<AbortController | null>(null); // ✅ For canceling fetch on unmount

  // ✅ Core fetch function to get current parse status
  const fetchStatus = useCallback(async () => {
    // ✅ Stop polling if we've retried too many times
    if (retryCountRef.current >= 10) {
      clearInterval(intervalRef.current!);
      setError("Parsing is taking too long. Please try again.");
      setLoading(false);
      return;
    }

    abortRef.current = new AbortController(); // ✅ New controller for each request
    setLoading(true);

    try {
      const response = await axiosInstance.get("/api/user/profile/skills/status", {
        signal: abortRef.current.signal, // ✅ Cancel if component unmounts
      });

      const newStatus = response.data.status as ParseStatus;

      setStatus(newStatus);
      setError("");

      // ✅ Stop polling if parsing is complete or failed
      if (newStatus !== "in_progress" && intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    } catch (err: unknown) {
      // ✅ Ignore if aborted manually
      if ((err as DOMException)?.name === "CanceledError") {
        console.log("Request canceled by AbortController.");
        return;
      }

      console.error("Failed to fetch parse status:", err);
      setError("Failed to fetch parse status");

      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    } finally {
      retryCountRef.current += 1; // ✅ Count attempt
      setLoading(false);
    }
  }, []);

  // ✅ UI hook to retry manually from the component
  const refresh = useCallback(() => {
    retryCountRef.current = 0;
    fetchStatus();
  }, [fetchStatus]);

  // ✅ Start polling on mount (if enabled)
  useEffect(() => {
    if (!polling) return;

    retryCountRef.current = 0;
    fetchStatus(); // Run once immediately

    intervalRef.current = setInterval(fetchStatus, 3000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      // ✅ Cancel in-flight request on unmount
      abortRef.current?.abort();
    };
  }, [polling, fetchStatus]);

  return { status, error, loading, refresh };
}
