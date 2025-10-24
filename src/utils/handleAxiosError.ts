// src/utils/handleAxiosError.ts

import type { AxiosError } from "axios";

/**
 * Centralized Axios error handler.
 * Returns a clean UI message while logging full error info in development mode.
 */
export function handleAxiosError(
  error: unknown,
  fallbackMessage = "Unexpected error. Please try again."
): string {
  const axiosError = error as AxiosError<{ message?: string; [key: string]: unknown }>;

  // 🔍 Log full error context in development
  if (import.meta.env.DEV) {
    console.error("📛 [Handled Axios Error]:", {
      status: axiosError.response?.status,
      url: axiosError.config?.url,
      method: axiosError.config?.method,
      fullResponse: axiosError.response?.data,
    });
  }

  // 🎯 Return user-friendly message from backend, or fallback
  return axiosError.response?.data?.message || fallbackMessage;
}
