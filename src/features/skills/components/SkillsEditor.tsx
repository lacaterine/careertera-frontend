import { useEffect, useState, useCallback } from "react";
import type { Skill } from "@/types";
import {
  fetchSkills,
  createSkill,
  updateSkill,
  deleteSkill,
} from "@/features/skills/api";

export default function SkillsEditor() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [newSkill, setNewSkill] = useState({ name: "", level: "beginner" });
  const [editSkillId, setEditSkillId] = useState<number | null>(null);
  const [editSkillData, setEditSkillData] = useState({
    name: "",
    level: "beginner",
  });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadSkills = useCallback(async () => {
    try {
      const data = await fetchSkills();
      setSkills(data);
    } catch {
      setError("Error fetching skills.");
    }
  }, []);

  useEffect(() => {
    loadSkills();
  }, [loadSkills]);

  const handleAddSkill = async () => {
    try {
      await createSkill(newSkill);
      setMessage("Skill added.");
      setNewSkill({ name: "", level: "beginner" });
      loadSkills();
    } catch {
      setError("Error adding skill.");
    }
  };

  const handleDeleteSkill = async (id: number) => {
    try {
      await deleteSkill(id);
      setMessage("Skill deleted.");
      loadSkills();
    } catch {
      setError("Error deleting skill.");
    }
  };

  const handleEditSkill = (skill: Skill) => {
    setEditSkillId(skill.id);
    setEditSkillData({ name: skill.name, level: skill.level });
  };

  const handleSaveEdit = async () => {
    if (!editSkillId) return;
    try {
      await updateSkill(editSkillId, editSkillData);
      setMessage("Skill updated.");
      setEditSkillId(null);
      loadSkills();
    } catch {
      setError("Error updating skill.");
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto bg-white shadow-lg rounded-xl space-y-4">
      <h2 className="text-xl font-bold">Your Skills</h2>

      <ul className="space-y-2">
        {skills.map((skill) => (
          <li
            key={skill.id}
            className="flex justify-between items-center gap-2 border p-2 rounded"
          >
            {editSkillId === skill.id ? (
              <>
                <input
                  type="text"
                  value={editSkillData.name}
                  onChange={(e) =>
                    setEditSkillData({ ...editSkillData, name: e.target.value })
                  }
                  className="border p-1 rounded"
                />
                <select
                  value={editSkillData.level}
                  onChange={(e) =>
                    setEditSkillData({
                      ...editSkillData,
                      level: e.target.value,
                    })
                  }
                  className="border p-1 rounded"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="expert">Expert</option>
                </select>
                <button
                  onClick={handleSaveEdit}
                  className="bg-green-500 text-white px-2 py-1 rounded"
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <span>
                  {skill.name} ({skill.level})
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEditSkill(skill)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteSkill(skill.id)}
                    className="bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>

      <div className="space-y-2 mt-4">
        <h3 className="font-semibold">Add New Skill</h3>
        <input
          type="text"
          placeholder="Name"
          className="w-full border p-2 rounded"
          value={newSkill.name}
          onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
        />
        <select
          className="w-full border p-2 rounded"
          value={newSkill.level}
          onChange={(e) => setNewSkill({ ...newSkill, level: e.target.value })}
        >
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="expert">Expert</option>
        </select>
        <button
          onClick={handleAddSkill}
          className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
        >
          Add Skill
        </button>
      </div>

      {error && <p className="text-red-600">{error}</p>}
      {message && <p className="text-green-600">{message}</p>}
    </div>
  );
}
