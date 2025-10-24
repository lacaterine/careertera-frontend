// src/features/toast/context/ToastContext.ts

import { createContext } from "react";
import type { ToastContextType } from "./ToastProvider";

/**
 * Provides ToastContext to the app via the ToastProvider.
 */
export const ToastContext = createContext<ToastContextType | undefined>(
  undefined
);
