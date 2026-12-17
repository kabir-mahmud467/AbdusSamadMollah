import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "অ্যাডভোকেট আব্দুস সামাদ মোল্লা | চেয়ারম্যান পদপ্রার্থী, কায়েতপাড়া ইউনিয়ন",
  description:
    "অ্যাডভোকেট আব্দুস সামাদ মোল্লা—কায়েতপাড়া ইউনিয়ন পরিষদের চেয়ারম্যান পদপ্রার্থী। বাংলাদেশ জামায়াতে ইসলামী সমর্থিত। পরিচিতি, অঙ্গীকার ও প্রচারণার তথ্য এক জায়গায়।",
  applicationName: "অ্যাডভোকেট আব্দুস সামাদ মোল্লা — নির্বাচনী প্রচারণা",
  keywords: [
    "কায়েতপাড়া ইউনিয়ন",
    "কায়েতপাড়া নির্বাচন",
    "অ্যাডভোকেট আব্দুস সামাদ মোল্লা",
    "আব্দুস সামাদ মোল্লা",
    "Abdus Samad Mollah",
    "Kayetpara Union",
    "চেয়ারম্যান পদপ্রার্থী",
    "রূপগঞ্জ",
    "নারায়ণগঞ্জ",
    "বাংলাদেশ জামায়াতে ইসলামী",
  ],
  authors: [{ name: "অ্যাডভোকেট আব্দুস সামাদ মোল্লা নির্বাচনী প্রচারণা" }],
  creator: "অ্যাডভোকেট আব্দুস সামাদ মোল্লা নির্বাচনী প্রচারণা",
  openGraph: {
    type: "website",
    locale: "bn_BD",
    siteName: "অ্যাডভোকেট আব্দুস সামাদ মোল্লা",
    title: "অ্যাডভোকেট আব্দুস সামাদ মোল্লা | চেয়ারম্যান পদপ্রার্থী, কায়েতপাড়া ইউনিয়ন",
    description:
      "“আমি কায়েতপাড়ার শাসক নয়, সেবক হতে চাই।” পরিচিতি, অঙ্গীকার ও প্রচারণার তথ্য এক জায়গায়।",
  },
  twitter: {
    card: "summary",
    title: "অ্যাডভোকেট আব্দুস সামাদ মোল্লা | চেয়ারম্যান পদপ্রার্থী, কায়েতপাড়া ইউনিয়ন",
    description: "“আমি কায়েতপাড়ার শাসক নয়, সেবক হতে চাই।” পরিচিতি, অঙ্গীকার ও প্রচারণার তথ্য এক জায়গায়।",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#123d2f",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="bn" className="h-full">
      <head>
        {/* জাভাস্ক্রিপ্ট চালু থাকলে তবেই স্ক্রল রিভিল অ্যানিমেশন সক্রিয় হয় */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
      </head>
      <body className="min-h-full bg-cream font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
