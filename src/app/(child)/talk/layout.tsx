import type { Metadata } from "next";
import type { ReactNode } from "react";

// the page itself runs in the browser, so its title is set here
export const metadata: Metadata = { title: "मलाई भन्नु छ · I want to say" };

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
