// features/courses/components/CourseIntro.tsx
import type { CourseIntro } from "@/types";

interface Props {
  intro: CourseIntro;
}

export default function CourseIntro({ intro }: Props) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 mt-6">
      <h2 className="text-lg font-semibold">📚 Welcome to Your Course!</h2>
      <pre className="text-sm whitespace-pre-wrap mt-2">
        {JSON.stringify(intro, null, 2)}
      </pre>
    </div>
  );
}
