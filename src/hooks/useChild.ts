// hooks/useChild.ts
// Responsibility: the active child's profile for a screen that needs one. Goes
// to onboarding when this device has none. Null while loading.

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useActiveChildId } from "@/hooks/useActiveChildId";
import { getChild } from "@/services/children";
import type { Child } from "@/types";

export function useChild(): Child | null {
  const router = useRouter();
  const childId = useActiveChildId();
  const [child, setChild] = useState<Child | null>(null);

  useEffect(() => {
    if (childId === undefined) return; // still hydrating
    let cancelled = false;
    (async () => {
      const found = childId ? await getChild(childId) : null;
      if (cancelled) return;
      if (found) setChild(found);
      else router.replace("/onboarding");
    })();
    return () => {
      cancelled = true;
    };
  }, [childId, router]);

  return child && child.id === childId ? child : null;
}
