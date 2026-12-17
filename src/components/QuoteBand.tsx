import Image from "next/image";
import { Icon } from "@/components/Icon";
import { campaign, coreValues, images } from "@/data/election";

export default function QuoteBand() {
  return (
    <section
      aria-labelledby="quote-heading"
      className="relative overflow-hidden bg-marigold py-16 text-forest sm:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="dot-grid-forest absolute -left-6 top-0 h-48 w-48 opacity-70" />
        <div className="dot-grid-forest absolute -bottom-6 right-0 h-48 w-48 opacity-70" />
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border-[30px] border-forest/[0.05]" />
        <div className="absolute -bottom-28 -right-24 h-80 w-80 rounded-full border-[34px] border-forest/[0.05]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-marigold shadow-[0_16px_30px_-16px_rgba(11,42,32,0.8)]">
          <Icon name="quote" className="h-6 w-6" />
        </span>

        <h2 id="quote-heading" className="sr-only">
          প্রচারণার মূল উক্তি
        </h2>

        <blockquote className="mt-6">
          <p className="text-balance font-display text-[1.95rem] font-bold leading-[1.38] tracking-[-0.01em] text-forest sm:text-[2.7rem] lg:text-[3.15rem]">
            “আমি কায়েতপাড়ার শাসক নয়,{" "}
            <span className="relative inline-block whitespace-nowrap">
              সেবক হতে চাই
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1.5 left-0 h-3 w-full text-forest/30"
              >
                <path
                  d="M4 8.5C42 2.5 92 11 196 4.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="text-forest/60">।”</span>
          </p>
        </blockquote>

        <div className="mt-7 flex items-center justify-center gap-3">
          <span className="inline-flex h-12 w-12 shrink-0 overflow-hidden rounded-full shadow-[0_10px_20px_-12px_rgba(11,42,32,0.8)] ring-2 ring-forest/25">
            <Image
              src={images.avatar}
              alt=""
              width={360}
              height={360}
              sizes="48px"
              className="h-full w-full object-cover"
            />
          </span>
          <div className="text-left">
            <p className="font-display text-[1.05rem] font-bold leading-tight text-forest">
              {campaign.candidateName}
            </p>
            <p className="mt-0.5 text-[13px] font-medium text-forest/75">
              {campaign.role}, {campaign.union}
            </p>
          </div>
        </div>

        <ul className="mt-11 grid gap-4 sm:grid-cols-3">
          {coreValues.map((value) => (
            <li
              key={value.title}
              className="rounded-2xl border border-forest/10 bg-cream/75 p-5 text-left shadow-[0_18px_40px_-30px_rgba(11,42,32,0.55)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-cream"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest text-marigold">
                  <Icon name={value.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-display text-[1.2rem] font-bold text-forest">{value.title}</h3>
              </div>
              <p className="mt-3 text-[15px] leading-[1.8] text-forest/80">{value.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
