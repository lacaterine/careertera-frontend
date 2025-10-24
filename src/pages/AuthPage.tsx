import { useState } from "react";
import LoginForm from "@/features/auth/components/LoginForm";
import RegisterForm from "@/features/auth/components/RegisterForm";
import { useToast } from "@/features/toast/context/useToast";

/**
 * AuthPage shows login and register tabs with toggling UI.
 */
export default function AuthPage() {
  const [tab, setTab] = useState<"login" | "register">("login");
  const { showToast } = useToast(); // ✅ Inject toast context

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-xl space-y-6">
        {/* 🔁 Toggle Tabs */}
        <div className="flex justify-between border-b">
          <button
            className={`w-1/2 py-2 font-semibold transition-all ${
              tab === "login"
                ? "border-b-4 border-blue-600 text-blue-600"
                : "text-gray-500"
            }`}
            onClick={() => setTab("login")}
          >
            Sign In
          </button>
          <button
            className={`w-1/2 py-2 font-semibold transition-all ${
              tab === "register"
                ? "border-b-4 border-blue-600 text-blue-600"
                : "text-gray-500"
            }`}
            onClick={() => setTab("register")}
          >
            Register
          </button>
        </div>

        {/* 🧾 Form Display */}
        {tab === "login" ? <LoginForm /> : <RegisterForm />}
      </div>

      {/* ✅ Debug button for manual toast */}
      <button
        className="mt-6 text-sm text-blue-500 underline"
        onClick={() => showToast("✅ Test Toast: Looks like it works!", "info")}
      >
        Trigger Test Toast
      </button>
    </div>
  );
}
