import Image from "next/image";
import { Icon } from "@/components/Icon";
import { campaign, images } from "@/data/election";

/** হিরোর প্রধান চিত্র — প্রার্থীর গোলাকার প্রচারণা লোগো ও দুটি ভাসমান তথ্য কার্ড */
export default function HeroArt() {
  return (
    <div className="relative mx-auto w-full max-w-[500px] px-3 sm:px-2 lg:px-0">
      <div aria-hidden="true" className="absolute -inset-5 -z-10 rounded-[3.5rem] bg-marigold/20 blur-3xl" />

      <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-forest shadow-[0_45px_90px_-45px_rgba(18,61,47,0.7)] ring-1 ring-forest/10 sm:rounded-[3rem]">
        <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-40" />
        <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-cream/10" />
        <div aria-hidden="true" className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-forest-700/70 blur-2xl" />

        <div className="relative flex h-full w-full items-center justify-center p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="animate-spin-slow absolute inset-[7%] rounded-full border border-dashed border-marigold/45"
          />
          <div aria-hidden="true" className="absolute inset-[13%] rounded-full border border-cream/10" />

          <div className="relative h-[84%] w-[84%] overflow-hidden rounded-full shadow-[0_30px_60px_-25px_rgba(0,0,0,0.6)] ring-[5px] ring-marigold/70">
            <Image
              src={images.logo}
              alt={`${campaign.candidatePossessive} প্রচারণা লোগো`}
              width={500}
              height={500}
              priority
              sizes="(min-width: 1024px) 420px, (min-width: 640px) 380px, 80vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <span className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-marigold text-forest shadow-[0_12px_24px_-12px_rgba(0,0,0,0.55)] sm:right-6 sm:top-6 sm:h-12 sm:w-12">
          <Icon name="check" className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.6} />
        </span>
      </div>

      {/* ভাসমান কার্ড — পদ */}
      <div className="animate-floaty-slow absolute -left-2 top-7 z-10 flex items-center gap-3 rounded-2xl border border-line/80 bg-paper px-4 py-3 shadow-[0_18px_40px_-18px_rgba(11,42,32,0.5)] sm:-left-7 sm:top-10">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest text-marigold">
          <Icon name="ballot" className="h-5 w-5" />
        </span>
        <span className="flex flex-col">
          <span className="font-display text-[15px] font-semibold leading-tight text-ink">চেয়ারম্যান পদপ্রার্থী</span>
          <span className="mt-0.5 text-[11px] font-medium leading-tight text-muted">কায়েতপাড়া ইউনিয়ন পরিষদ</span>
        </span>
      </div>

      {/* ভাসমান কার্ড — সমর্থন */}
      <div className="animate-floaty absolute -bottom-5 -right-2 z-10 flex items-center gap-3 rounded-2xl border border-line/80 bg-paper px-4 py-3 shadow-[0_18px_40px_-18px_rgba(11,42,32,0.5)] sm:-bottom-6 sm:-right-6">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-marigold/25 text-forest">
          <Icon name="shield" className="h-5 w-5" />
        </span>
        <span className="flex flex-col">
          <span className="font-display text-[14px] font-semibold leading-tight text-ink">
            {campaign.partyName}
          </span>
          <span className="mt-0.5 text-[11px] font-medium leading-tight text-muted">সমর্থিত প্রার্থী</span>
        </span>
      </div>
    </div>
  );
}
