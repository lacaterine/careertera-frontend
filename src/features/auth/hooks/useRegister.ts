// src/features/auth/hooks/useRegister.ts
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { registerUser } from "../api/registerApi";
import { handleAxiosError } from "@/utils/handleAxiosError";
import { useToast } from "@/features/toast/context/useToast";

export function useRegister() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      await registerUser({ name, email, password });

      showToast("Boom 💥 You're officially in. Let’s light this up!", "success");

      // Reset fields
      setName("");
      setEmail("");
      setPassword("");

      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      const friendly = getFriendlyRegisterError(err);
      showToast(friendly, "error");
    } finally {
      setLoading(false);
    }
  };

  return {
    name,
    email,
    password,
    loading,
    setName,
    setEmail,
    setPassword,
    handleSubmit,
  };
}

/**
 * Converts backend errors into fun, clear messages.
 */
function getFriendlyRegisterError(error: unknown): string {
  const fallback = "Something went sideways. But hey — we’re not giving up.";

  const message = handleAxiosError(error, fallback).toLowerCase();

  if (message.includes("already") || message.includes("exists")) {
    return "That email’s already in the system. Want to log in instead?";
  }

  if (message.includes("400") || message.includes("invalid")) {
    return "Looks like something’s off in your input. Give it a quick check.";
  }

  if (message.includes("500")) {
    return "Our server had a mini-rebellion. It’ll be back. Try again soon.";
  }

  if (message.includes("network")) {
    return "No internet? We need a bit of juice to complete your signup.";
  }

  return fallback;
}
