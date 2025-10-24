// src/features/toast/context/ToastProvider.tsx

import { useState, type ReactNode } from "react";
import { ToastContext } from "./ToastContext";
import { v4 as uuidv4 } from "uuid";
import type { Toast, ToastType } from "../types/toastTypes";

/**
 * Provides state and methods to manage toast notifications.
 */
export interface ToastContextType {
  toasts: Toast[];
  showToast: (message: string, type: ToastType) => void;
  removeToast: (id: string) => void;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: ToastType) => {
    const id = uuidv4();
    const newToast: Toast = { id, message, type };
    setToasts((prev) => [...prev, newToast]);
    // 🔥 Removal now handled in ToastContainer via useEffect
    console.log("[Toast] Showing toast:", newToast);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <ToastContext.Provider value={{ toasts, showToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
}
