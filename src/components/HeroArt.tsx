import Image from "next/image";
import { Icon } from "@/components/Icon";
import { campaign, heroPortrait } from "@/data/election";

/**
 * হিরোর প্রধান চিত্র — প্রার্থীর বর্গাকার প্রতিকৃতি।
 * ছবির অনুপাত ও কনটেইনারের অনুপাত একই (১:১), তাই মোবাইল ও ডেস্কটপে ছবির কোনো অংশ কাটা পড়ে না।
 * নিচের তথ্য-পট্টি ছবির একেবারে নিচের স্যুটের অংশে সামান্য ওভারল্যাপ করে; মুখ বা চেহারা ঢাকে না।
 */
export default function HeroArt() {
  return (
    <div className="relative mx-auto w-full max-w-[500px] px-1 sm:px-0">
      <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[3rem] bg-marigold/20 blur-3xl" />

      {/* প্রতিকৃতির ফ্রেম */}
      <div className="relative overflow-hidden rounded-[2.25rem] bg-forest p-2 shadow-[0_45px_90px_-45px_rgba(18,61,47,0.7)] ring-1 ring-forest/10 sm:rounded-[2.75rem] sm:p-2.5">
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-25" />

        <div className="relative aspect-square overflow-hidden rounded-[1.8rem] bg-sand sm:rounded-[2.25rem]">
          <Image
            src={heroPortrait.src}
            alt={heroPortrait.alt}
            width={heroPortrait.width}
            height={heroPortrait.height}
            priority
            sizes="(min-width: 1024px) 500px, (min-width: 640px) 480px, 92vw"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* ছবির কোণে ছোট মার্ক */}
        <span className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-marigold text-forest shadow-[0_12px_24px_-12px_rgba(0,0,0,0.55)] sm:right-6 sm:top-6 sm:h-12 sm:w-12">
          <Icon name="check" className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.6} />
        </span>
      </div>

      {/* তথ্য-পট্টি */}
      <div className="relative z-10 mx-auto -mt-7 w-[90%] rounded-2xl border border-line/80 bg-paper px-4 py-3.5 shadow-[0_22px_45px_-22px_rgba(11,42,32,0.55)] sm:px-5 sm:py-4">
        <div className="grid grid-cols-2 items-center gap-3 sm:gap-4">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-forest text-marigold sm:h-10 sm:w-10">
              <Icon name="ballot" className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="font-display text-[12.5px] font-semibold leading-tight text-ink sm:text-[14.5px]">
                চেয়ারম্যান পদপ্রার্থী
              </span>
              <span className="mt-0.5 text-[10px] font-medium leading-tight text-muted sm:text-[11px]">
                কায়েতপাড়া ইউনিয়ন পরিষদ
              </span>
            </span>
          </div>

          <div className="flex min-w-0 items-center gap-2.5 border-l border-line pl-3 sm:gap-3 sm:pl-4">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-marigold/25 text-forest sm:h-10 sm:w-10">
              <Icon name="shield" className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="font-display text-[12.5px] font-semibold leading-tight text-ink sm:text-[14px]">
                {campaign.partyName}
              </span>
              <span className="mt-0.5 text-[10px] font-medium leading-tight text-muted sm:text-[11px]">
                সমর্থিত প্রার্থী
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
