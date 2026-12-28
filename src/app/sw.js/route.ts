// app/sw.js/route.ts
// Responsibility: build /sw.js, the offline worker, once per build, with the
// list of files that build needs. The logic is in offline/worker.js.

import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { LESSONS } from "@/data/lessons";

export const dynamic = "force-static";

const PAGES = [
  "/",
  "/onboarding",
  "/dashboard",
  "/settings",
  "/talk",
  "/my-day",
  "/calm",
  "/parent",
  ...LESSONS.map(({ id }) => `/activity/${id}`),
];

// Folders and files in public/ that the pages above show or play.
const PUBLIC = ["images", "audio", "icons", "screenshots", "hero.svg"];

const hash = (data: string | Buffer) =>
  createHash("sha256").update(data).digest("hex").slice(0, 12);

async function listFiles(folder: string): Promise<string[]> {
  const entries = await readdir(folder, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name));
}

async function getAssets(): Promise<Record<string, string>> {
  const publicFolder = join(process.cwd(), "public");
  const staticFolder = join(process.cwd(), ".next", "static");
  const assets: Record<string, string> = {};
  // for browsers too old to run this worker
  const { polyfillFiles }: { polyfillFiles: string[] } = JSON.parse(
    await readFile(join(process.cwd(), ".next", "build-manifest.json"), "utf8"),
  );

  for (const file of (await listFiles(publicFolder)).sort()) {
    const path = file.slice(publicFolder.length).replaceAll("\\", "/");
    if (!PUBLIC.includes(path.split("/")[1])) continue;
    assets[path] = `${path}?v=${hash(await readFile(file))}`;
  }

  // Next.js already puts a content hash in these names. Of the fonts, only
  // the preloaded ones (".p.") hold the Nepali and Latin letters the app uses.
  for (const file of (await listFiles(staticFolder)).sort()) {
    const path = `/_next/static${file.slice(staticFolder.length).replaceAll("\\", "/")}`;
    if (polyfillFiles.includes(path.replace("/_next/", ""))) continue;
    if (/\/chunks\/.+\.(js|css)$/.test(path) || /\.p\.[^/]+\.woff2$/.test(path)) {
      assets[path] = path;
    }
  }
  return assets;
}

export async function GET() {
  const worker = await readFile(
    join(process.cwd(), "src", "offline", "worker.js"),
    "utf8",
  );
  const assets = JSON.stringify(await getAssets());
  // Pages are saved again on every build, because their HTML names the build.
  const version = hash(`${worker}${assets}${Date.now()}`);

  // Functions, so "$" in a value is not read as a replacement pattern.
  const body = worker
    .replace("__VERSION__", () => version)
    .replace("__PAGES__", () => JSON.stringify(PAGES))
    .replace("__ASSETS__", () => assets);

  return new Response(body, {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
