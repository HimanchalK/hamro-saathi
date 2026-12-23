import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "अभिभावक ड्यासबोर्ड · Parent dashboard",
  robots: { index: false }, // empty without a profile on this device
};

export default function ParentLayout({ children }: { children: ReactNode }) {
  return children;
}
