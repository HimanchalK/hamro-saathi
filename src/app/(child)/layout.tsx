import type { Metadata } from "next";
import { OfflineSetup } from "@/components/offline/OfflineSetup";

export const metadata: Metadata = {
  title: "सिक्ने ठाउँ · Learning space",
  robots: { index: false }, // empty without a profile on this device
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <OfflineSetup />
      {children}
    </>
  );
}
