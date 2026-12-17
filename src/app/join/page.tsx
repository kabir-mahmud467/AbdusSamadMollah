import type { Metadata } from "next";
import JoinSection from "@/components/JoinSection";
import PhotoFrameStudio from "@/components/PhotoFrameStudio";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "পাশে থাকুন",
  description:
    "এই সেবার যাত্রায় পাশে থাকুন। প্রচারণার বার্তা শেয়ার করুন, প্রোফাইল ছবিতে ফ্রেম দিন এবং ভোটের দিন সঠিক সিদ্ধান্ত নিন।",
  path: "/join",
});

export default function JoinPage() {
  return (
    <>
      <JoinSection />
      <PhotoFrameStudio />
    </>
  );
}
