// src/main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import "./index.css";

import { CareerProfileProvider } from "@/features/careerProfiles/context/CareerProfileProvider";
import { ToastProvider } from "@/features/toast/context/ToastProvider";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <CareerProfileProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </CareerProfileProvider>
  </BrowserRouter>
);
