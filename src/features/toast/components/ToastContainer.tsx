// src/features/toast/components/ToastContainer.tsx
import { useEffect } from "react";
import { useToast } from "../context/useToast";

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  useEffect(() => {
    if (toasts.length === 0) return;

    const timers = toasts.map((toast) =>
      setTimeout(() => {
        removeToast(toast.id);
      }, 4000)
    );

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [toasts]);

  console.log("[ToastContainer] Rendering toasts:", toasts);

  return (
    <div className="fixed top-6 right-6 z-50 space-y-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`w-80 p-4 rounded-xl border shadow-md flex items-start gap-2 text-sm animate-fade-in-up transition-all
            ${
              toast.type === "success"
                ? "bg-green-100 text-green-700 border-green-300"
                : toast.type === "error"
                ? "bg-red-100 text-red-700 border-red-300"
                : "bg-blue-100 text-blue-700 border-blue-300"
            }
          `}
        >
          <span>
            {toast.type === "success" && "✅"}
            {toast.type === "error" && "⚠️"}
            {toast.type === "info" && "ℹ️"}
          </span>
          <p className="flex-1">{toast.message}</p>
          <button
            className="text-lg font-bold px-2"
            onClick={() => removeToast(toast.id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
