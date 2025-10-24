//skills/components/ResumeUpload.tsx
import { useState } from "react";
import { uploadResume } from "@/features/skills/api";
import useParseStatus from "@/features/skills/hooks/useParseStatus";
import StatusMessage from "@/features/courses/components/StatusMessage";

export default function ResumeUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const { status } = useParseStatus(); // live polling state

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError("Please select a file to upload.");
      return;
    }

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await uploadResume(file);
      setSuccess("Resume uploaded! Parsing started...");
    } catch (err) {
      console.error("CV upload error:", err);
      setError("Failed to upload your resume. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] || null;
    setFile(selected);
  };

  if (status === "in_progress") {
    return null; // don't show upload form while parsing
  }

  return (
    <form onSubmit={handleUpload} className="space-y-4">
      {error && <StatusMessage message={error} type="error" />}
      {success && <StatusMessage message={success} type="success" />}

      <input
        type="file"
        accept=".pdf,.docx"
        onChange={handleFileChange}
        className="block w-full p-3 border rounded-lg"
        required
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
      >
        {loading ? "Uploading..." : "Upload Resume"}
      </button>
    </form>
  );
}
