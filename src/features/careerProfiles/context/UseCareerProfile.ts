// src/features/careerProfiles/context/useCareerProfile.ts
import { useContext } from "react";
import { CareerProfileContext } from "./CareerProfileContext";

export function useCareerProfile() {
  const context = useContext(CareerProfileContext);
  if (!context) {
    throw new Error("useCareerProfile must be used within a CareerProfileProvider");
  }
  return context;
}
