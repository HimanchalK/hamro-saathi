import type { Metadata, Viewport } from "next";
import { Baloo_2, Inter, Lexend, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { ForgetMoods } from "@/components/layout/ForgetMoods";
import { LanguageReady } from "@/components/language/LanguageReady";
import { DEFAULT_LANGUAGE, LANGUAGE_SCRIPT } from "@/i18n/language";
import { DEVELOPER, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

// Nepali and English letters are both sent with the app, so text looks the same
// on every phone and offline. The offline worker saves the preloaded files.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
});
const heading = Baloo_2({
  subsets: ["devanagari", "latin"],
  variable: "--font-baloo",
});
const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — A Gentle Learning Companion`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  category: "education",
  authors: [{ name: DEVELOPER.name, url: DEVELOPER.url }],
  creator: DEVELOPER.name,
  publisher: DEVELOPER.name,
  keywords: [
    "Hamro Saathi",
    "हाम्रो साथी",
    "autism learning app",
    "autism Nepal",
    "अटिजम",
    "neurodivergent children",
    "special education Nepal",
    "Nepali learning app for kids",
    DEVELOPER.name,
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — A Gentle Learning Companion`,
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "ne_NP",
    alternateLocale: "en_US",
  },
  // the picture comes from opengraph-image.png
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — A Gentle Learning Companion`,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = { themeColor: "#fcfaf3" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={DEFAULT_LANGUAGE}
      suppressHydrationWarning // the inline scripts below edit these attributes
      data-calm-mode="off"
      data-dyslexia-font="off"
      data-colorblind-mode="off"
      data-large-text="off"
      data-reduce-motion="off"
      data-mute-sounds="off"
      data-high-contrast="off"
      data-dark-mode="off"
      className={cn(
        "h-full",
        "antialiased",
        "font-sans",
        inter.variable,
        devanagari.variable,
        heading.variable,
        lexend.variable,
      )}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANGUAGE_SCRIPT }} />
        <script
          // Sync stored accessibility flags onto <html> before hydration.
          // Only write a value when the stored flag is truthy ('on'); the
          // SSR'd defaults above are all 'off', so unmodified flags stay
          // consistent between server and client and we avoid a
          // hydration mismatch on the <html> element.
          dangerouslySetInnerHTML={{
            __html: `try{
              var raw = window.localStorage.getItem('hamro:accessibility');
              if (!raw) { /* nothing stored, keep SSR defaults */ }
              else {
                var s = JSON.parse(raw);
                var m = ['calmMode','dyslexiaFont','colorblindMode','largeText','reduceMotion','muteSounds','highContrast','darkMode'];
                var d = ['data-calm-mode','data-dyslexia-font','data-colorblind-mode','data-large-text','data-reduce-motion','data-mute-sounds','data-high-contrast','data-dark-mode'];
                var h = document.documentElement;
                for (var i = 0; i < m.length; i++) {
                  if (s[m[i]]) { h.setAttribute(d[i], 'on'); }
                }
              }
            } catch (_) {}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <LanguageReady />
        <ForgetMoods />
        {children}
      </body>
    </html>
  );
}
