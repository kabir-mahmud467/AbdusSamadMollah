import type { Metadata } from "next";
import AboutSection from "@/components/AboutSection";
import QuoteBand from "@/components/QuoteBand";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "পরিচিতি",
  description:
    "অ্যাডভোকেট আব্দুস সামাদ মোল্লা—কায়েতপাড়া ইউনিয়ন পরিষদের চেয়ারম্যান পদপ্রার্থীর পরিচয়, পদ ও নির্বাচনী এলাকার তথ্য। বাংলাদেশ জামায়াতে ইসলামী সমর্থিত।",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutSection />
      <QuoteBand />
    </>
  );
}
