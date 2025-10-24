import { useState } from "react";
import StatusMessage from "@/features/courses/components/StatusMessage";
import axiosInstance from "@/api/axiosInstance";

export default function SkillsFinalizeForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | "">("");
  const [message, setMessage] = useState("");

  const handleFinalize = async () => {
    setLoading(true);
    setStatus("");
    setMessage("");

    try {
      const res = await axiosInstance.post("/user/profile/skills/finalize");
      setStatus("success");
      setMessage(
        res.data?.message || "Skills finalized. You’re ready to continue!"
      );
    } catch (err) {
      console.error("Finalize error:", err);
      setStatus("error");
      setMessage("Could not finalize skills. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-6 space-y-4">
      <button
        onClick={handleFinalize}
        disabled={loading}
        className="w-full bg-green-600 text-white p-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50"
      >
        {loading ? "Finalizing..." : "Finalize Skills"}
      </button>

      {status && <StatusMessage type={status} message={message} />}
    </div>
  );
}
