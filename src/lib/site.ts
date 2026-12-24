// lib/site.ts
// Responsibility: what search engines and link previews are told about the app.

export const SITE_URL = "https://hamro-saathi.vercel.app";
export const DEVELOPER = {
  name: "Himanchal Khatiwada",
  url: "https://himanchalk.com.np",
} as const;
export const TEAM = [DEVELOPER.name, "Sonam Prasai", "Pariskrit Baral"] as const;
export const SOURCE_URL = "https://github.com/HimanchalK/hamro-saathi";
export const BUILT_WITH = "Next.js · React · TypeScript · Tailwind CSS";
export const SITE_NAME = "Hamro Saathi (हाम्रो साथी)";
export const SITE_DESCRIPTION =
  "A free, calm learning app in Nepali and English for autistic and neurodivergent children. Matching, counting and sequencing at the child's own pace.";
