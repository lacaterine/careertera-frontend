// features/courses/components/JobSelector.tsx
import type { Job } from "@/types";

interface Props {
  jobs: Job[];
  selectedJob: Job | null;
  onSelect: (job: Job) => void;
}

export default function JobSelector({ jobs, selectedJob, onSelect }: Props) {
  return (
    <section>
      <p className="text-base font-medium mb-2">Select a Job Goal:</p>
      <div className="space-y-2">
        {jobs.map((job, idx) => (
          <div
            key={idx}
            className={`cursor-pointer p-3 border rounded ${
              selectedJob?.title === job.title
                ? "bg-blue-100 border-blue-500"
                : "hover:bg-gray-50"
            }`}
            onClick={() => onSelect(job)}
          >
            <strong>{job.title}</strong>
            <p className="text-sm text-muted">{job.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
