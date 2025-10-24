import { Navigate, useLocation } from "react-router-dom"; // Navigation tools
import { isLoggedIn } from "@/services/authService"; // Auth checker
import React from "react"; // Import React types

// 🧠 This component blocks access to private routes for unauthenticated users
export default function RequireAuth({
  children,
}: {
  children: React.ReactNode;
}) {
  const location = useLocation(); // Tracks current route for redirect memory

  if (!isLoggedIn()) {
    // ❌ Not logged in: redirect to login and save original destination
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // ✅ Authenticated: render protected page/component
  return <>{children}</>; // Note: wrapped in fragment because ReactNode could be multiple elements
}
