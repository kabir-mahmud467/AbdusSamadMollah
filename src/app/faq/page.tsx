import type { Metadata } from "next";
import FaqSection from "@/components/FaqSection";
import { FaqStructuredData } from "@/components/StructuredData";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "প্রশ্নোত্তর",
  description:
    "অ্যাডভোকেট আব্দুস সামাদ মোল্লার নির্বাচন, ভোটের সময়, ভোটকেন্দ্র ও প্রচারণা নিয়ে সাধারণ প্রশ্নের উত্তর।",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <FaqStructuredData />
      <FaqSection />
    </>
  );
}
