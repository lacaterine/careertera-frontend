// src/pages/ResumeFlow.tsx
import ResumeUpload from "@/features/skills/components/ResumeUpload";
import ResumeParseStatus from "@/features/skills/components/ResumeParseStatus";
import SkillsParsedList from "@/features/skills/components/SkillsParsedList";
import SkillsFinalizeForm from "@/features/skills/components/SkillsFinalizeForm";
import { useWorkflowGuard } from "@/features/onboarding/hooks/useWorkflowGuard";
import useParseStatus from "@/features/skills/hooks/useParseStatus";
import StatusMessage from "@/features/courses/components/StatusMessage";

export default function ResumeFlow() {
  useWorkflowGuard(); // redirect if profile not selected, etc.

  const { status, error, loading } = useParseStatus();

  return (
    <section className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
        Upload Your CV & Finalize Skills
      </h1>

      {error && <StatusMessage message={error} type="error" />}
      {loading && <ResumeParseStatus />}

      {status === "not_started" && <ResumeUpload />}
      {status === "in_progress" && <ResumeParseStatus />}
      {status === "complete" && (
        <>
          <SkillsParsedList />
          <SkillsFinalizeForm />
        </>
      )}
    </section>
  );
}
