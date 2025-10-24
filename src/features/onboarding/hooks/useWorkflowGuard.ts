import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCareerProfile } from "@/features/careerProfiles/context/UseCareerProfile";

/**
 * This hook ensures the user cannot access certain pages
 * unless a career profile has been selected.
 * Redirects to dashboard if the profile is missing.
 */
export function useWorkflowGuard() {
  const { selectedProfile, isLoading } = useCareerProfile();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !selectedProfile) {
      navigate("/dashboard"); // Redirect if no profile selected
    }
  }, [isLoading, selectedProfile, navigate]);
}
