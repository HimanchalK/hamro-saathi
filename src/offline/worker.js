// offline/worker.js
// Responsibility: the service worker that lets the app open without internet.
// app/sw.js/route.ts serves it with the three values below filled in at build
// time. It only ever requests this site's own files, and stores nothing about
// a child: profiles and progress stay in localStorage.

const VERSION = "__VERSION__";
const PAGES = __PAGES__;
// path -> path with a content hash, so an update downloads only changed files
const ASSETS = __ASSETS__;

const PAGE_CACHE = `hamro-pages-${VERSION}`;
const ASSET_CACHE = "hamro-assets";
// On a very weak connection, open the saved page instead of a blank screen.
const PAGE_WAIT_MS = 4000;

self.addEventListener("install", (event) => event.waitUntil(saveEverything()));
self.addEventListener("activate", (event) => event.waitUntil(removeOldFiles()));

async function saveEverything() {
  const assets = await caches.open(ASSET_CACHE);
  const saved = new Set((await assets.keys()).map(({ url }) => url));
  // One by one, so a download that is cut off continues where it stopped.
  await Promise.all(
    Object.values(ASSETS)
      .filter((path) => !saved.has(new URL(path, self.location.origin).href))
      .map((path) => assets.add(path)),
  );
  const pages = await caches.open(PAGE_CACHE);
  await pages.addAll(PAGES.map((path) => new Request(path, { cache: "reload" })));
}

async function removeOldFiles() {
  for (const name of await caches.keys()) {
    if (name.startsWith("hamro-pages-") && name !== PAGE_CACHE) await caches.delete(name);
  }
  const assets = await caches.open(ASSET_CACHE);
  const current = new Set(
    Object.values(ASSETS).map((path) => new URL(path, self.location.origin).href),
  );
  for (const request of await assets.keys()) {
    if (!current.has(request.url)) await assets.delete(request);
  }
  // Without this, a page that is already open would only work offline after
  // being opened a second time.
  await self.clients.claim();
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(openPage(request, url.pathname));
  } else if (Object.hasOwn(ASSETS, url.pathname)) {
    event.respondWith(openAsset(request, url.pathname));
  } else if (url.pathname === "/_next/image") {
    event.respondWith(openResizedImage(request, url.searchParams.get("url")));
  }
  // Anything else goes to the network as usual. When Next.js cannot fetch the
  // data for a link, it opens the page normally, which openPage() answers.
});

// Newest page when there is internet, the saved one when there is not.
async function openPage(request, path) {
  const pages = await caches.open(PAGE_CACHE);
  // ignoreVary: Next.js varies pages by headers that a saved copy never has
  const saved = await pages.match(path, { ignoreVary: true });
  const fresh = fetch(request); // guidelines-allow: opens this site's own page
  if (!saved) return fresh;

  const waited = new Promise((resolve) => {
    setTimeout(resolve, PAGE_WAIT_MS, saved); // guidelines-allow: network fallback, the screen never changes by itself
  });
  return Promise.race([fresh.catch(() => saved), waited]);
}

async function openAsset(request, path) {
  const assets = await caches.open(ASSET_CACHE);
  const saved = await assets.match(ASSETS[path], { ignoreVary: true });
  if (!saved) return fetch(request); // guidelines-allow: loads this site's own file
  const range = request.headers.get("range");
  return range ? partOf(saved, range) : saved;
}

async function openResizedImage(request, original) {
  try {
    return await fetch(request); // guidelines-allow: loads this site's own picture
  } catch (error) {
    if (original && Object.hasOwn(ASSETS, original)) {
      return openAsset(request, original);
    }
    throw error;
  }
}

// Browsers may ask for sound in byte ranges, and a cache only stores whole
// files, so answer with 206 Partial Content (RFC 9110, section 14).
async function partOf(response, range) {
  const file = await response.blob();
  const match = /^bytes=(\d+)-(\d*)$/.exec(range);
  if (!match) return new Response(file, { headers: response.headers });

  const start = Number(match[1]);
  const end = Math.min(match[2] ? Number(match[2]) : Infinity, file.size - 1);
  if (start > end) {
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": `bytes */${file.size}` },
    });
  }
  return new Response(file.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": response.headers.get("Content-Type") ?? "",
      "Content-Length": String(end - start + 1),
      "Content-Range": `bytes ${start}-${end}/${file.size}`,
    },
  });
}
