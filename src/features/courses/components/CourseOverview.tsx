// features/courses/components/CourseOverview.tsx
import type { CourseOverview } from "@/types";

interface Props {
  overview: CourseOverview;
}

export default function CourseOverview({ overview }: Props) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 mt-4">
      <h2 className="text-lg font-semibold">📋 Course Overview</h2>
      <pre className="text-sm whitespace-pre-wrap mt-2">
        {JSON.stringify(overview, null, 2)}
      </pre>
    </div>
  );
}
