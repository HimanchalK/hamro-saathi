// components/offline/OfflineSetup.tsx
// Responsibility: save the app for offline use once a family opens the
// learning space. The landing page does not, so visitors download nothing extra.

"use client";

import { useEffect } from "react";
import { prepareOffline } from "@/offline/register";

export function OfflineSetup() {
  useEffect(() => {
    void prepareOffline();
  }, []);

  return null;
}
