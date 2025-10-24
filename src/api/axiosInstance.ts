// src/api/axiosInstance.ts
import axios from "axios";
import { getAuthToken } from "@/services/authService";

// 🔁 Switch baseURL depending on environment:
// DEV uses proxy (handled by Vite), PROD hits backend directly
const baseURL = import.meta.env.DEV ? "/api" : "http://192.168.110.147:5000";

const axiosInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔐 Inject token automatically into all requests
axiosInstance.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // 🔍 Log request info in dev
  if (import.meta.env.DEV) {
    console.log("📤 [Request]", {
      url: config.url,
      method: config.method,
      data: config.data,
      params: config.params,
      headers: config.headers,
    });
  }

  return config;
});

// 📥 Response and error logging
axiosInstance.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV) {
      console.log("✅ [Response]", {
        url: response.config.url,
        status: response.status,
        data: response.data,
      });
    }
    return response;
  },
  (error) => {
    if (import.meta.env.DEV) {
      console.error("❌ [Error]", {
        url: error.config?.url,
        status: error.response?.status,
        data: error.response?.data,
      });
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
