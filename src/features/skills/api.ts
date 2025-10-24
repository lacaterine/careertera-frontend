// src/features/skills/api.ts
import axiosInstance from "@/api/axiosInstance";
import type { Skill, NewSkill } from "@/types";

// 🔍 GET: Fetch all user skills
export async function fetchSkills(): Promise<Skill[]> {
  const response = await axiosInstance.get("/user/profile/skills");
  return response.data;
}

// ➕ POST: Add a new skill
export async function createSkill(skill: NewSkill): Promise<Skill> {
  const response = await axiosInstance.post("/user/profile/skills", skill);
  return response.data;
}

// 📝 PUT: Update an existing skill
export async function updateSkill(
  skillId: number,
  updates: Partial<Skill>
): Promise<Skill> {
  const response = await axiosInstance.put(
    `/user/profile/skills/${skillId}`,
    updates
  );
  return response.data;
}

// ❌ DELETE: Remove a skill
export async function deleteSkill(skillId: number): Promise<void> {
  await axiosInstance.delete(`/user/profile/skills/${skillId}`);
}

// 🔄 GET: Poll CV parsing status
export async function getParseStatus(): Promise<
  "not_started" | "in_progress" | "complete" | "failed"
> {
  const response = await axiosInstance.get("/user/profile/skills/status");
  return response.data.status;
}

// 📄 POST: Upload resume for AI-based parsing
export async function uploadResume(file: File): Promise<void> {
  const formData = new FormData();
  formData.append("file", file);

  await axiosInstance.post("/user/profile/cv-upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}
