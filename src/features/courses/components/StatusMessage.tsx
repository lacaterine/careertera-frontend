// features/courses/components/StatusMessage.tsx

interface Props {
  message: string;
  type: "success" | "error" | "info" | "loading";
}

export default function StatusMessage({ message, type }: Props) {
  const classes = {
    success: "bg-green-100 text-green-700 border-green-300",
    error: "bg-red-100 text-red-700 border-red-300",
    info: "bg-blue-100 text-blue-700 border-blue-300",
    loading: "bg-gray-100 text-gray-700 border-gray-300",
  };

  const icons = {
    success: "✅",
    error: "⚠️",
    info: "ℹ️",
    loading: "⏳",
  };

  return (
    <div
      className={`p-4 rounded-xl border text-sm font-medium flex items-start gap-2 ${classes[type]}`}
    >
      <span>{icons[type]}</span>
      <p className="flex-1">{message}</p>
    </div>
  );
}
