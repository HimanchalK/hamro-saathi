// components/layout/ForgetMoods.tsx
// Responsibility: erase the mood answers that earlier versions saved.

"use client";

import { useEffect } from "react";
import { forgetMoods } from "@/services/privacy";

export function ForgetMoods() {
  useEffect(forgetMoods, []);
  return null;
}
