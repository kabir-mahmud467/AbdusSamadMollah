import type { Metadata } from "next";
import CommitmentsSection from "@/components/CommitmentsSection";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "অঙ্গীকার",
  description:
    "কায়েতপাড়া ইউনিয়নের চেয়ারম্যান পদপ্রার্থী অ্যাডভোকেট আব্দুস সামাদ মোল্লার ৬ দফা অঙ্গীকার—স্বচ্ছ পরিষদ, হকদারের সেবা, শিক্ষা-স্বাস্থ্য ও পরিচ্ছন্ন ইউনিয়ন।",
  path: "/commitments",
});

export default function CommitmentsPage() {
  return <CommitmentsSection />;
}
