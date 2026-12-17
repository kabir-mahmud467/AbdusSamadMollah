import type { Metadata } from "next";
import GallerySection from "@/components/GallerySection";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "কর্মসূচি",
  description:
    "কায়েতপাড়া ইউনিয়নে অ্যাডভোকেট আব্দুস সামাদ মোল্লার কর্মসূচি—শিক্ষার্থীদের শুভেচ্ছা, ক্রীড়া প্রতিযোগিতা, মসজিদে শুভেচ্ছা বিনিময় ও ফ্রি চক্ষু শিবিরের ছবি।",
  path: "/programs",
});

export default function ProgramsPage() {
  return <GallerySection />;
}
