import { Loader2 } from "lucide-react"; // spinning loading indicator
import useParseStatus from "@/features/skills/hooks/useParseStatus";
import StatusMessage from "@/features/courses/components/StatusMessage";

export default function ResumeParseStatus() {
  const { loading, error, refresh } = useParseStatus();

  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-4 text-center text-gray-700 dark:text-gray-200">
      {loading && (
        <>
          <Loader2 className="animate-spin h-10 w-10 text-blue-600" />
          <p className="text-lg font-medium">Parsing your resume…</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            This may take a few seconds depending on your file and AI processing
            time.
          </p>
        </>
      )}

      {error && (
        <>
          <StatusMessage type="error" message={error} />
          <button
            onClick={refresh}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Retry Parsing
          </button>
        </>
      )}
    </div>
  );
}
