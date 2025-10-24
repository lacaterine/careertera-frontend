import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "@/api/axiosInstance";
import { handleAxiosError } from "@/utils/handleAxiosError";
import { saveAuthToken } from "@/services/authService";
import { useToast } from "@/features/toast/context/useToast";

/**
 * Hook to handle login form logic, token saving, and redirection.
 */
export function useLogin() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);

  /**
   * Handle form submission for login.
   */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axiosInstance.post("/auth/login", { email, password });
      const token = res.data?.token;

      if (!token) {
        throw new Error("Oops! No token received from server.");
      }

      saveAuthToken(token, remember);
      showToast("Welcome back, world-shaker. Let’s get to work. 🔥", "success");

      navigate("/dashboard");
    } catch (err) {
      console.warn("[useLogin] Login failed — caught error:", err);
      const friendlyMessage = getFriendlyLoginError(err);
      console.info("[useLogin] Friendly error message:", friendlyMessage);
      showToast(friendlyMessage, "error");
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    password,
    remember,
    loading,
    setEmail,
    setPassword,
    setRemember,
    handleSubmit,
  };
}

/**
 * Transforms raw backend error responses into helpful,
 * empowering messages with CareerTera’s rebellious tone.
 */
function getFriendlyLoginError(err: unknown): string {
  const fallback = "Couldn’t sign you in. But hey, let’s try that again. 💪";

  const message = handleAxiosError(err, fallback).toLowerCase();

  if (message.includes("401") || message.includes("unauthorized")) {
    return "Wrong credentials? We’ve all been there. Double-check and show 'em who's boss.";
  }

  if (message.includes("500")) {
    return "Our servers had a moment. Not your fault. Try again shortly.";
  }

  if (message.includes("network")) {
    return "No connection? Your internet may be on vacation. Let’s try reconnecting.";
  }

  if (message.includes("token")) {
    return "Couldn’t verify your login. Refresh and give it another go.";
  }

  return fallback;
}
