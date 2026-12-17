import Link from "next/link";
import HeroArt from "@/components/HeroArt";
import { Icon } from "@/components/Icon";
import { campaign } from "@/data/election";

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-cream">
      {/* পটভূমির হালকা সাজসজ্জা */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-marigold/10 blur-3xl" />
        <div className="absolute -right-28 top-10 h-[460px] w-[460px] rounded-full border border-forest/[0.06]" />
        <div className="absolute -right-10 top-28 h-[300px] w-[300px] rounded-full border border-forest/[0.05]" />
        <div className="dot-grid-forest absolute bottom-6 left-0 h-44 w-56 opacity-60" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-11 px-5 pb-16 pt-7 sm:px-8 sm:gap-14 sm:pb-20 sm:pt-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:pb-24 lg:pt-20">
        {/* বাঁ পাশের লেখা — মোবাইলে ছবির নিচে, ডেস্কটপে বাঁ পাশে */}
        <div className="order-2 max-w-2xl lg:order-1">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-forest/15 bg-paper px-4 py-2 text-[13px] font-medium text-forest shadow-[0_8px_24px_-16px_rgba(18,61,47,0.45)] sm:text-sm">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brick" />
            {campaign.role} • {campaign.union}
          </p>

          <h1 className="mt-6 font-display text-[2.35rem] font-bold leading-[1.22] tracking-[-0.01em] text-ink min-[400px]:text-[2.65rem] sm:text-[3.25rem] lg:text-[3.2rem] xl:text-[3.85rem]">
            <span className="sr-only">{campaign.candidateName} — </span>{" "}
            আমি কায়েতপাড়ার
            <br />{" "}
            শাসক নয়,
            <br />{" "}
            <span className="relative inline-block text-forest">
              সেবক হতে চাই
              <span className="text-marigold">।</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full text-marigold sm:-bottom-3"
              >
                <path
                  d="M4 8.5C42 2.5 92 11 196 4.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-pretty text-[1.06rem] leading-[1.9] text-muted sm:text-lg">
            কায়েতপাড়া ইউনিয়নের চেয়ারম্যান পদপ্রার্থী{" "}
            <strong className="font-semibold text-ink">{campaign.candidateName}</strong>। সততা, জবাবদিহি ও সেবার
            প্রত্যয়ে আপনার পাশে।
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/commitments"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-4 text-base font-semibold text-cream shadow-[0_20px_38px_-20px_rgba(18,61,47,0.95)] transition duration-300 hover:-translate-y-0.5 hover:bg-forest-700"
            >
              <Icon name="list" className="h-5 w-5 text-marigold" />
              আমার অঙ্গীকার দেখুন
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-forest/20 bg-transparent px-7 py-4 text-base font-semibold text-forest transition duration-300 hover:-translate-y-0.5 hover:border-forest/40 hover:bg-paper"
            >
              পরিচিতি জানুন
            </Link>
          </div>

          <div className="mt-9 flex items-center gap-3.5">
            <span aria-hidden="true" className="h-10 w-1 shrink-0 rounded-full bg-marigold" />
            <p className="font-display text-[1.1rem] font-semibold leading-snug text-forest sm:text-xl">
              “{campaign.buildSlogan}”
            </p>
          </div>
        </div>

        {/* ডান পাশের চিত্র — মোবাইলে সবার উপরে */}
        <div className="order-1 lg:order-2 lg:pl-2">
          <HeroArt />
        </div>
      </div>
    </section>
  );
}
