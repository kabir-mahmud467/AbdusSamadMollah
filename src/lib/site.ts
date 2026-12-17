import type { Metadata } from "next";

/**
 * সাইটের মূল ঠিকানা। Vercel-এ ডিপ্লয় করার পর যদি ডোমেইন আলাদা হয়,
 * তাহলে Vercel Project Settings → Environment Variables-এ
 * NEXT_PUBLIC_SITE_URL=https://your-domain.com যোগ করুন।
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://abdussamadmollah.vercel.app"
).replace(/\/+$/, "");

export const SITE_NAME = "অ্যাডভোকেট আব্দুস সামাদ মোল্লা";

export const SITE_TITLE =
  "অ্যাডভোকেট আব্দুস সামাদ মোল্লা | চেয়ারম্যান পদপ্রার্থী, কায়েতপাড়া ইউনিয়ন";

export const SITE_DESCRIPTION =
  "কায়েতপাড়া ইউনিয়নের চেয়ারম্যান পদপ্রার্থী অ্যাডভোকেট আব্দুস সামাদ মোল্লার পরিচিতি, ৬ দফা অঙ্গীকার ও কর্মসূচি। বাংলাদেশ জামায়াতে ইসলামী সমর্থিত।";

export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "অ্যাডভোকেট আব্দুস সামাদ মোল্লা — কায়েতপাড়া ইউনিয়ন পরিষদের চেয়ারম্যান পদপ্রার্থী",
} as const;

type PageMetadataInput = {
  /** পেজের ছোট শিরোনাম; সাইটের নাম স্বয়ংক্রিয়ভাবে যোগ হবে */
  title: string;
  description: string;
  /** সাইটের ভেতরের পথ, যেমন "/about" */
  path: string;
};

/** প্রতিটি আলাদা রুটের জন্য ক্যানোনিকাল, ওপেন গ্রাফ ও টুইটার মেটাডেটা তৈরি করে */
export function createPageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const canonical = path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`;
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "bn-BD": canonical,
        "x-default": canonical,
      },
    },
    openGraph: {
      type: "website",
      locale: "bn_BD",
      url: canonical,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
