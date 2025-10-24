// src/features/auth/api/registerApi.ts
import axiosInstance from "@/api/axiosInstance";

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

// 🔐 POST: Register a new user
export async function registerUser(data: RegisterData) {
  const response = await axiosInstance.post("/auth/register", data);
  return response.data;
}
