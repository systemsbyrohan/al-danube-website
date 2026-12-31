import type { Metadata } from "next";
import { getDictionary, hasLocale } from "@/content";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function pageMeta(lang: string, path: string, title: string, description: string): Metadata {
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: `${title} | ${dict.company.legal}`,
    description,
    alternates: { languages: { en: `${base}/en/${path}/`, ar: `${base}/ar/${path}/` } },
    openGraph: {
      type: "website",
      siteName: dict.company.legal,
      title: `${title} | ${dict.company.legal}`,
      description,
      locale: lang === "ar" ? "ar_OM" : "en_OM",
      images: [{ url: `${base}/og.jpg`, width: 1200, height: 630 }],
    },
  };
}
