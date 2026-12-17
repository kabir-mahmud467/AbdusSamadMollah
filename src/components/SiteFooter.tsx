import Link from "next/link";
import { Icon } from "@/components/Icon";
import Logo from "@/components/Logo";
import { campaign, navItems } from "@/data/election";
import { toBn } from "@/lib/format";

const footerMessages = ["শাসক নয়, সেবক", "গড়ে তুলবো আমাদের কায়েতপাড়া", "সততা • জবাবদিহি • সেবা"];

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-forest-900 text-cream">
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute right-0 top-0 h-56 w-56 opacity-25" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full border border-cream/[0.05]"
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-16 sm:px-8">
        <div className="grid gap-11 pb-12 lg:grid-cols-[1.35fr_0.62fr_0.78fr_1.1fr] lg:gap-10">
          {/* ব্র্যান্ড */}
          <div>
            <Logo light subtitle={`${campaign.role} • ${campaign.union}`} />
            <p className="mt-5 max-w-sm text-[15px] leading-[1.9] text-cream/65">
              “{campaign.buildSlogan}”—এই লক্ষ্যকে সামনে রেখে সততা, জবাবদিহি ও সেবার প্রত্যয়ে কায়েতপাড়ার মানুষের
              পাশে।
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-marigold/25 bg-marigold/10 px-3.5 py-1.5 text-xs font-medium text-marigold-soft">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-marigold" />
              {campaign.partySupport}
            </p>
          </div>

          {/* দ্রুত লিংক */}
          <nav aria-label="ফুটার মেনু">
            <h2 className="font-display text-[1.05rem] font-semibold text-cream">দ্রুত লিংক</h2>
            <ul className="mt-4 space-y-3 text-[15px] text-cream/65">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex items-center gap-2.5 transition-colors hover:text-marigold">
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-marigold/70" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* বার্তা */}
          <div>
            <h2 className="font-display text-[1.05rem] font-semibold text-cream">প্রচারণার বার্তা</h2>
            <ul className="mt-4 space-y-3 text-[15px] text-cream/65">
              {footerMessages.map((message) => (
                <li key={message} className="flex items-start gap-2.5">
                  <Icon name="checkCircle" className="mt-0.5 h-4 w-4 shrink-0 text-marigold" />
                  <span>{message}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* স্বচ্ছতা */}
          <div>
            <h2 className="font-display text-[1.05rem] font-semibold text-cream">স্বচ্ছ তথ্য</h2>
            <p className="mt-4 text-[13.5px] leading-[1.85] text-cream/60">
              এই ওয়েবসাইটটি {campaign.candidatePossessive} নির্বাচনী প্রচারণার জন্য তৈরি একটি স্বতন্ত্র সাইট। এটি বাংলাদেশ
              নির্বাচন কমিশন, কায়েতপাড়া ইউনিয়ন পরিষদ বা কোনো সরকারি সংস্থার ওয়েবসাইট নয়। নির্বাচনসংক্রান্ত
              চূড়ান্ত তথ্যের জন্য নির্বাচন কমিশনের ঘোষণা অনুসরণ করুন।
            </p>
            <p className="mt-3 text-[13px] leading-[1.8] text-cream/45">
              এই সাইটে কোনো ফর্ম বা ব্যাকএন্ড নেই; দর্শনার্থীদের কোনো ব্যক্তিগত তথ্য সংগ্রহ করা হয় না।
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-cream/10 py-6 text-[13px] text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {toBn(new Date().getFullYear())} {campaign.candidateName} নির্বাচনী প্রচারণা। সর্বস্বত্ব সংরক্ষিত।
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 self-start font-medium text-cream/70 transition-colors hover:text-marigold sm:self-auto"
          >
            <Icon name="arrowUp" className="h-4 w-4" />
            উপরে ফিরে যান
          </a>
        </div>
      </div>
    </footer>
  );
}
