import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "सिक्ने ठाउँ · Learning space",
  robots: { index: false }, // empty without a profile on this device
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
