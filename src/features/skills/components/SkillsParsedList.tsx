import { useEffect, useState } from "react";
import { fetchSkills } from "@/features/skills/api";
import type { Skill } from "@/types";
import StatusMessage from "@/features/courses/components/StatusMessage";

export default function SkillsParsedList() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSkills()
      .then((data) => setSkills(data))
      .catch((err) => {
        console.error("Failed to fetch parsed skills:", err);
        setError("Unable to load parsed skills. Try refreshing the page.");
      });
  }, []);

  if (error) {
    return <StatusMessage message={error} type="error" />;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
        Parsed Skills
      </h2>

      <ul className="space-y-2">
        {skills.map((skill) => (
          <li
            key={skill.id}
            className="px-4 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm border"
          >
            <div className="flex justify-between">
              <span className="font-medium">{skill.name}</span>
              <span className="text-sm text-gray-500">{skill.level}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
