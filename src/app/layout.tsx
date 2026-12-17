import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: `${SITE_NAME} — নির্বাচনী প্রচারণা`,
  keywords: [
    "কায়েতপাড়া ইউনিয়ন",
    "কায়েতপাড়া ইউনিয়ন পরিষদ",
    "কায়েতপাড়া নির্বাচন",
    "কায়েতপাড়া চেয়ারম্যান",
    "কায়েতপাড়া কর্মসূচি",
    "কায়েতপাড়া চক্ষু শিবির",
    "ফ্রি চক্ষু শিবির",
    "অ্যাডভোকেট আব্দুস সামাদ মোল্লা যোগাযোগ",
    "অ্যাডভোকেট আব্দুস সামাদ মোল্লা",
    "আব্দুস সামাদ মোল্লা",
    "Abdus Samad Mollah",
    "Advocate Abdus Samad Mollah",
    "Kayetpara Union",
    "Kayetpara election",
    "রূপগঞ্জ",
    "নারায়ণগঞ্জ",
    "চেয়ারম্যান পদপ্রার্থী",
    "বাংলাদেশ জামায়াতে ইসলামী",
  ],
  authors: [{ name: `${SITE_NAME} নির্বাচনী প্রচারণা`, url: SITE_URL }],
  creator: `${SITE_NAME} নির্বাচনী প্রচারণা`,
  publisher: `${SITE_NAME} নির্বাচনী প্রচারণা`,
  category: "politics",
  alternates: {
    canonical: "/",
    languages: {
      "bn-BD": "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "h03ofif2n_sxAUnHGT00eKV9PTOyTMKySmJ0lf4MhFc",
  },
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#123d2f" },
    { media: "(prefers-color-scheme: dark)", color: "#123d2f" },
  ],
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="bn-BD" className="h-full">
      <head>
        {/* প্রধান বাংলা ফন্ট আগে লোড করে টেক্সট দ্রুত দেখানো */}
        <link
          rel="preload"
          href="/fonts/anek-bangla-bengali.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/hind-siliguri-400-bengali.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* জাভাস্ক্রিপ্ট চালু থাকলে তবেই স্ক্রল রিভিল অ্যানিমেশন সক্রিয় হয় */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
      </head>
      <body className="min-h-full bg-cream font-sans text-ink antialiased">
        <div id="top" className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
