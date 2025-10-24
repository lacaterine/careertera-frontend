// src/components/CareerProfileCard.tsx
// import React from "react";
import type { CareerProfile } from "@/types";

interface Props {
  profile: CareerProfile;
}

export default function CareerProfileCard({ profile }: Props) {
  return (
    <div className="p-4 bg-white rounded shadow">
      <p className="font-semibold text-lg">{profile.label}</p>
      <p>Estado: {profile.status}</p>
      <p>Días restantes de formación: {profile.training_days_remaining}</p>
      <p>Pausado: {profile.pause_status ? "Sí" : "No"}</p>
    </div>
  );
}
