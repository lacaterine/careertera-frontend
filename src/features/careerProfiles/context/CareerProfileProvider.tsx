// src/features/careerProfiles/context/CareerProfileProvider.tsx

import React, { useState } from "react";
import { CareerProfileContext } from "./CareerProfileContext";
import axiosInstance from "@/api/axiosInstance";

// 📌 Local type for individual user profile
export interface CareerProfile {
  id: number;
  label: string;
  status: string;
  training_days_remaining: number;
  pause_status: boolean;
}

// 📌 Context type for use across the app
export interface CareerProfileContextType {
  selectedProfile: CareerProfile | null;
  setSelectedProfile: (profile: CareerProfile) => void;
  selectProfileById: (profileId: number) => Promise<void>;
  isLoading: boolean;
  error: string;
}

// ✅ Provider to manage career profile state
export const CareerProfileProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [selectedProfile, setSelectedProfile] = useState<CareerProfile | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔁 Select profile and sync with backend
  const selectProfileById = async (profileId: number) => {
    setIsLoading(true);
    setError("");

    try {
      const res = await axiosInstance.post(`/user/profile/select/${profileId}`);
      const { label } = res.data;

      setSelectedProfile({
        id: profileId,
        label,
        status: "",
        training_days_remaining: 0,
        pause_status: false,
      });

      localStorage.setItem("selectedProfileId", profileId.toString());
    } catch (err) {
      console.error("Error selecting profile:", err);
      setError("Failed to select profile.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <CareerProfileContext.Provider
      value={{
        selectedProfile,
        setSelectedProfile,
        selectProfileById,
        isLoading,
        error,
      }}
    >
      {children}
    </CareerProfileContext.Provider>
  );
};
