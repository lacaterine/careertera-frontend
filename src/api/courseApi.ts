import axiosInstance from "@/api/axiosInstance";
import type {
  Job,
  CourseIntro,
  CourseOverview,
  ConfirmJobPayload,
  GenerateCoursePayload,
  UpdateProgressPayload,
} from "@/types";

// Job options based on selected career profile
export async function fetchJobs() {
  return await axiosInstance.get<{ data: Job[] }>("/user/profile/jobs");
}

// Confirm selected job for planning
export async function confirmJob(data: ConfirmJobPayload) {
  return await axiosInstance.post("/job/analysis/confirm", data);
}

// Generate AI-based course outline
export async function generateCourse(data: GenerateCoursePayload) {
  return await axiosInstance.post<{ message?: string }>(
    "/user/profile/courses/generate",
    data
  );
}

// Save the generated course permanently
export async function saveCourse() {
  return await axiosInstance.post("/user/profile/courses/save");
}

// Get course intro section (welcome message)
export async function getWelcome() {
  return await axiosInstance.get<{ intro: CourseIntro }>("/courses/start");
}

// Confirm course outline (final approval)
export async function confirmOutline(data: { outline_id: string }) {
  return await axiosInstance.post("/course/confirm", data);
}

// Get full structured course overview
export async function getOverview() {
  return await axiosInstance.get<{ data: CourseOverview }>("/courses/overview");
}

// Update lesson progress
export async function updateProgress(data: UpdateProgressPayload) {
  return await axiosInstance.put("/courses/progress", data);
}
