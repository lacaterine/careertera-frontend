// src/pages/Dashboard.tsx
import { useEffect, useState, useCallback } from "react";
import axiosInstance from "@/api/axiosInstance";
import { useCareerProfile } from "@/features/careerProfiles/context/UseCareerProfile";

interface CareerProfile {
  id: number;
  label: string;
  status: string;
  training_days_remaining: number;
  pause_status: boolean;
}

export default function Dashboard() {
  const [profiles, setProfiles] = useState<CareerProfile[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const {
    selectedProfile,
    selectProfileById,
    isLoading: selecting,
    error: selectError,
  } = useCareerProfile();

  const fetchCareerProfiles = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const res = await axiosInstance.get(`/api/career-profiles?page=${page}`);
      const { profiles, total_pages } = res.data;
      setProfiles(profiles);
      setTotalPages(total_pages);
    } catch (err: unknown) {
      console.error("Error fetching profiles:", err);
      setError("Failed to load profiles.");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchCareerProfiles();
  }, [fetchCareerProfiles]);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Career Profiles</h1>

      {loading && <p className="text-gray-600">Loading profiles...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {selectError && <p className="text-red-600">{selectError}</p>}

      <div className="space-y-4">
        {profiles.map((profile) => (
          <div
            key={profile.id}
            className={`p-4 border rounded shadow bg-white ${
              selectedProfile?.id === profile.id ? "border-blue-600" : ""
            }`}
          >
            <p className="text-lg font-semibold">{profile.label}</p>
            <p>Status: {profile.status}</p>
            <p>Training Days Remaining: {profile.training_days_remaining}</p>
            <p>Paused: {profile.pause_status ? "Yes" : "No"}</p>

            <button
              onClick={() => selectProfileById(profile.id)}
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
              disabled={selecting}
            >
              {selectedProfile?.id === profile.id ? "Selected" : "Select"}
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-6">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 disabled:opacity-50"
        >
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
