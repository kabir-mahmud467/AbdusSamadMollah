import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import { ContactStructuredData } from "@/components/StructuredData";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "যোগাযোগ",
  description:
    "যোগাযোগ করুন—ফেসবুক পেজ, মোবাইল ০১৬৭৫-৬৪৬০৮৯, ইমেইল ও কায়েতপাড়া ইউনিয়ন, রূপগঞ্জ, নারায়ণগঞ্জের ঠিকানা।",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactStructuredData />
      <ContactSection />
    </>
  );
}
