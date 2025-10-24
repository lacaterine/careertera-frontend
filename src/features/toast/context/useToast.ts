// src/features/toast/context/useToast.ts

import { useContext } from "react";
import { ToastContext } from "./ToastContext";

/**
 * Custom hook to access toast functionality.
 * Returns showToast and toast removal control if needed.
 */
export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    console.error("🔥 ToastContext is undefined — likely due to being outside the provider.");
    throw new Error("useToast must be used within a ToastProvider");
  }

  // Expose only what's needed in most cases
  return {
    showToast: context.showToast,
    removeToast: context.removeToast,
    toasts: context.toasts,
  };
}
