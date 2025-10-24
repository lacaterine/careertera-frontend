//types/index.ts

// Career Profiles
export interface CareerProfile {
  id: number;
  label: string;
  status: string;
  training_days_remaining: number;
  pause_status: boolean;
}

// Skills
export type Skill = {
  id: number;
  name: string;
  level: string;
};

export type NewSkill = Omit<Skill, "id">;

// Jobs (AI-suggested career directions)
export interface Job {
  title: string;
  description: string;
}

// Course Generation Intro Message (AI response)
export interface CourseIntro {
  headline: string;
  message: string;
  [key: string]: unknown;
}

// Overview of a Generated Course
export interface CourseOverview {
  title: string;
  total_weeks: number;
  sections: {
    title: string;
    objective: string;
  }[];
}

// Enum type suggestion for future strict typing
export type LearningStyle =
  | "ai_pick"
  | "video"
  | "classroom"
  | "motivational"
  | "job_simulation";

// For future use if needed:
// export interface Course {
//   id: number;
//   title: string;
//   style: LearningStyle;
//   hours_per_week: number;
//   total_weeks: number;
//   created_at: string;
// }

// Course-related request payloads

export interface ConfirmJobPayload {
  confirmed: boolean;
  notes?: string;
}

export interface GenerateCoursePayload {
  style: string;
  hours_per_week: number;
  total_weeks: number;
}

export interface UpdateProgressPayload {
  course_id: number;
  lesson: string;
  progress: number;
}
