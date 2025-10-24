// src/features/courses/hooks/useCoursePlanner.ts
import { useEffect, useState } from "react";
import {
  fetchJobs,
  confirmJob,
  generateCourse,
  saveCourse,
  getWelcome,
  getOverview,
} from "@/api/courseApi";
import { handleAxiosError } from "@/utils/handleAxiosError";
import { useCareerProfile } from "@/features/careerProfiles/context/UseCareerProfile";
import type { Job, CourseIntro, CourseOverview } from "@/types";

type StatusType = "success" | "error" | "info";

export function useCoursePlanner() {
  const { selectedProfile } = useCareerProfile();

  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [style, setStyle] = useState("ai_pick");
  const [hoursPerWeek, setHoursPerWeek] = useState(6);

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState<StatusType>("info");

  const [courseIntro, setCourseIntro] = useState<CourseIntro | null>(null);
  const [overview, setOverview] = useState<CourseOverview | null>(null);

  useEffect(() => {
    if (!selectedProfile) return;

    const loadJobs = async () => {
      try {
        const res = await fetchJobs();
        setJobs(res.data?.data || []);
      } catch (error) {
        const msg = handleAxiosError(error, "Failed to load jobs.");
        setStatusMessage(`Error: ${msg}`);
        setStatusType("error");
      }
    };

    loadJobs();
  }, [selectedProfile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) {
      setStatusMessage("Please select a job goal.");
      setStatusType("error");
      return;
    }

    setLoading(true);
    setStatusMessage("Generating your personalized course...");
    setStatusType("info");

    try {
      await confirmJob({ confirmed: true, notes: selectedJob.title });

      const generated = await generateCourse({
        style,
        hours_per_week: hoursPerWeek,
        total_weeks: 3,
      });

      await saveCourse();

      const welcome = await getWelcome();
      setCourseIntro(welcome.data.intro);

      const overviewRes = await getOverview();
      setOverview(overviewRes.data.data);

      setStatusMessage(generated.data.message || "Course generated successfully!");
      setStatusType("success");
    } catch (error) {
      const msg = handleAxiosError(error, "Unexpected error. Please try again.");
      setStatusMessage(`Error: ${msg}`);
      setStatusType("error");
    } finally {
      setLoading(false);
    }
  };

  return {
    selectedProfile,
    jobs,
    selectedJob,
    setSelectedJob,
    style,
    setStyle,
    hoursPerWeek,
    setHoursPerWeek,
    loading,
    statusMessage,
    statusType,
    courseIntro,
    overview,
    handleSubmit,
  };
}
