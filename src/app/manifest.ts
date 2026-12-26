import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "हाम्रो साथी",
    description: SITE_DESCRIPTION,
    lang: "ne",
    // goes on to onboarding when the device has no profile yet
    // stays the same if start_url changes, so an installed app is updated
    // instead of being treated as a different one
    id: "/",
    start_url: "/dashboard",
    scope: "/",
    shortcuts: [
      { name: "मलाई भन्नु छ · I want to say", short_name: "मलाई भन्नु छ", url: "/talk" },
      { name: "मेरो दिन · My Day", short_name: "मेरो दिन", url: "/my-day" },
      { name: "शान्त कुना · Calm Corner", short_name: "शान्त कुना", url: "/calm" },
    ],
    display: "standalone",
    background_color: "#fcfaf3",
    theme_color: "#fcfaf3",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
