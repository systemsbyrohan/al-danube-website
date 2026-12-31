import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IBM_Plex_Sans_Arabic, Manrope } from "next/font/google";
import { getDictionary, hasLocale, locales } from "@/content";
import "../globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    metadataBase: new URL(process.env.SITE_URL ?? (base ? "https://systemsbyrohan.github.io" : "https://al-danube-website-demo1.vercel.app")),
    alternates: { languages: { en: `${base}/en/`, ar: `${base}/ar/` } },
    icons: { icon: `${base}/favicon.ico`, apple: `${base}/apple-icon.png` },
    openGraph: {
      type: "website",
      siteName: dict.meta.title,
      title: dict.meta.title,
      description: dict.meta.description,
      locale: lang === "ar" ? "ar_OM" : "en_OM",
      images: [{ url: `${base}/og.jpg`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", images: [`${base}/og.jpg`] },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={`${manrope.variable} ${plexArabic.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
