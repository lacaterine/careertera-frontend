// src/features/careerProfiles/context/CareerProfileContext.ts
import { createContext } from "react";
import type { CareerProfileContextType } from "./CareerProfileProvider";

export const CareerProfileContext = createContext<
  CareerProfileContextType | undefined
>(undefined);
