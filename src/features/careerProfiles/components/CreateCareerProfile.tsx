// src/features/careerProfiles/components/CreateCareerProfile.tsx
import { useState } from "react";
import axiosInstance from "@/api/axiosInstance";
import { useCareerProfile } from "@/features/careerProfiles/context/UseCareerProfile";
import StatusMessage from "@/features/courses/components/StatusMessage";
import { handleAxiosError } from "@/utils/handleAxiosError";

export default function CreateCareerProfile() {
  const { selectProfileById } = useCareerProfile();

  const [label, setLabel] = useState("");
  const [trainingDays, setTrainingDays] = useState(30);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState<"success" | "error" | "info">(
    "info"
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim()) {
      setStatusMessage("Please enter a career goal or label.");
      setStatusType("error");
      return;
    }

    setLoading(true);
    setStatusMessage("Creating your career profile...");
    setStatusType("info");

    try {
      const response = await axiosInstance.post("/user/profile", {
        label,
        training_days: trainingDays,
      });

      const profileId = response.data?.id;
      if (!profileId) {
        throw new Error("Invalid response from server: Missing profile ID.");
      }

      await selectProfileById(profileId);

      setStatusMessage("Profile created and activated!");
      setStatusType("success");
    } catch (err: unknown) {
      const errorMsg = handleAxiosError(err, "Failed to create profile.");
      setStatusMessage(errorMsg);
      setStatusType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-6 bg-white rounded-lg shadow space-y-4"
    >
      <h2 className="text-xl font-semibold text-gray-800">
        🎯 Create Career Profile
      </h2>

      {statusMessage && (
        <StatusMessage message={statusMessage} type={statusType} />
      )}

      <label className="block">
        <span className="text-gray-700 font-medium">Career Goal</span>
        <input
          type="text"
          placeholder="e.g. Full-Stack Developer"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          className="mt-1 block w-full rounded-md border p-2"
          required
        />
      </label>

      <label className="block">
        <span className="text-gray-700 font-medium">
          Training Days Available
        </span>
        <input
          type="number"
          min={1}
          value={trainingDays}
          onChange={(e) => setTrainingDays(Number(e.target.value))}
          className="mt-1 block w-full rounded-md border p-2"
          required
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition disabled:opacity-60"
      >
        {loading ? "Creating..." : "Create Profile"}
      </button>
    </form>
  );
}
