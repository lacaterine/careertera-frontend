// features/courses/components/CourseForm.tsx
interface Props {
  style: string;
  hoursPerWeek: number;
  loading: boolean;
  onStyleChange: (value: string) => void;
  onHoursChange: (value: number) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const learningStyleOptions = [
  { label: "AI-Picked", value: "ai_pick" },
  { label: "Video-Based", value: "video" },
  { label: "Classroom", value: "classroom" },
  { label: "Motivational", value: "motivational" },
  { label: "Job Simulation", value: "job_simulation" },
];

export default function CourseForm({
  style,
  hoursPerWeek,
  loading,
  onStyleChange,
  onHoursChange,
  onSubmit,
}: Props) {
  return (
    <form onSubmit={onSubmit} className="space-y-4 pt-6">
      <div>
        <label className="block text-sm font-medium mb-1">Learning Style</label>
        <select
          value={style}
          onChange={(e) => onStyleChange(e.target.value)}
          className="w-full border rounded px-3 py-2"
        >
          {learningStyleOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Hours Per Week</label>
        <input
          type="number"
          min={1}
          value={hoursPerWeek}
          onChange={(e) => onHoursChange(parseInt(e.target.value))}
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Generating..." : "Generate Course"}
      </button>
    </form>
  );
}
