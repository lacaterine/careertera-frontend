// src/App.tsx

import { Routes, Route, Navigate } from "react-router-dom";

// Pages
import AuthPage from "@/pages/AuthPage";
import Dashboard from "@/pages/Dashboard";
import ResumeFlow from "@/pages/ResumeFlow";

// Features
import CreateCareerProfile from "@/features/careerProfiles/components/CreateCareerProfile";

// Route guard
import RequireAuth from "@/routes/RequireAuth";

// Toasts
import ToastContainer from "@/features/toast/components/ToastContainer";

export default function App() {
  return (
    <>
      <Routes>
        {/* 🔓 Public Route */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<AuthPage />} />

        {/* 🔐 Private Routes */}
        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <Dashboard />
            </RequireAuth>
          }
        />
        <Route
          path="/resume"
          element={
            <RequireAuth>
              <ResumeFlow />
            </RequireAuth>
          }
        />
        <Route
          path="/create-profile"
          element={
            <RequireAuth>
              <CreateCareerProfile />
            </RequireAuth>
          }
        />
      </Routes>

      {/* ✅ Global Toasts */}
      <ToastContainer />
    </>
  );
}
