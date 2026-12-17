import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { campaign, navItems, programItems } from "@/data/election";
import { toBn } from "@/lib/format";

const routeIcons: Record<string, IconName> = {
  "/": "home",
  "/about": "users",
  "/commitments": "list",
  "/programs": "calendar",
  "/join": "heart",
  "/contact": "phone",
};

const featuredPrograms = programItems.slice(0, 3);

export default function HomeHighlights() {
  return (
    <>
      {/* দ্রুত রুটসমূহ */}
      <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="dot-grid-forest pointer-events-none absolute -left-8 top-8 h-48 w-48 opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full border border-forest/[0.05]"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="এক নজরে"
              title={
                <>
                  যা যা <span className="text-leaf">জানতে চান</span>
                </>
              }
              description="প্রার্থীর পরিচয়, অঙ্গীকার, কর্মসূচি, পাশে থাকার উপায় ও যোগাযোগ—প্রতিটি বিষয় আলাদা পেজে সাজানো।"
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {navItems
              .filter((item) => item.href !== "/")
              .map((item, index) => (
              <Reveal key={item.href} delay={index * 70} className="h-full">
                <Link
                  href={item.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-paper p-6 transition duration-300 hover:-translate-y-1.5 hover:border-forest/20 hover:shadow-[0_32px_60px_-38px_rgba(18,61,47,0.5)] sm:p-7"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-marigold/[0.08] transition-transform duration-500 group-hover:scale-125"
                  />

                  <div className="relative flex items-center justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-marigold">
                      <Icon name={routeIcons[item.href]} className="h-[22px] w-[22px]" />
                    </span>
                    <span className="font-display text-[1.7rem] font-bold leading-none text-ink/15">
                      {toBn(index + 1).padStart(2, "০")}
                    </span>
                  </div>

                  <h3 className="relative mt-5 font-display text-[1.25rem] font-semibold leading-snug text-ink">
                    {item.label}
                  </h3>
                  <p className="relative mt-2.5 text-[15px] leading-[1.85] text-muted">{item.description}</p>

                  <span className="relative mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-forest">
                    দেখুন
                    <Icon
                      name="arrowRight"
                      className="h-4 w-4 text-marigold transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* নির্বাচিত কর্মসূচি */}
      <section className="relative overflow-hidden border-y border-line/80 bg-sand py-20 sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="dot-grid-forest pointer-events-none absolute -right-8 top-10 h-56 w-56 opacity-60"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow="কর্মসূচি"
                title={
                  <>
                    মানুষের পাশে <span className="text-leaf">আমাদের আয়োজন</span>
                  </>
                }
                description="শিক্ষার্থীদের শুভেচ্ছা, ক্রীড়া প্রতিযোগিতা, মসজিদে শুভেচ্ছা বিনিময় ও ফ্রি চক্ষু শিবির—কয়েকটি মুহূর্ত এক নজরে।"
              />
              <Link
                href="/programs"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-forest/20 bg-paper px-5 py-2.5 text-sm font-semibold text-forest transition hover:-translate-y-0.5 hover:border-forest/40"
              >
                সব কর্মসূচি দেখুন
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 text-marigold transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {featuredPrograms.map((item, index) => (
              <Reveal key={item.src} delay={index * 80} className="h-full">
                <Link
                  href="/programs"
                  className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-paper p-3 shadow-[0_32px_65px_-45px_rgba(18,61,47,0.55)] transition duration-300 hover:-translate-y-1.5 hover:border-forest/20"
                >
                  <div className="overflow-hidden rounded-[1.35rem] bg-sand">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      sizes="(min-width: 768px) 33vw, 92vw"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-3 pb-2 pt-4">
                    <span className="inline-flex w-fit items-center rounded-full bg-forest/[0.07] px-3 py-1 text-xs font-semibold text-forest">
                      {item.label}
                    </span>
                    <h3 className="mt-2.5 font-display text-[1.15rem] font-semibold leading-snug text-ink">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* পাশে থাকার আহ্বান */}
      <section className="relative overflow-hidden bg-forest py-16 text-cream sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="dot-grid absolute right-0 top-0 h-72 w-72 opacity-45" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-cream/[0.07]" />
        </div>

        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-7 px-5 text-center sm:px-8">
          <div>
            <p className="flex items-center justify-center gap-3 text-sm font-semibold tracking-[0.02em] text-marigold">
              <span aria-hidden="true" className="h-px w-7 bg-marigold/70" />
              পাশে থাকুন
              <span aria-hidden="true" className="h-px w-7 bg-marigold/70" />
            </p>
            <h2 className="mt-4 text-balance font-display text-[1.85rem] font-bold leading-[1.3] text-cream sm:text-[2.35rem]">
              এই সেবার যাত্রায় <span className="text-marigold">আপনিও থাকুন</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty leading-[1.85] text-cream/70">
              {campaign.partySupport}। ভোটের দিন সঠিক সিদ্ধান্ত নিন এবং এই বার্তা পরিবার ও প্রতিবেশীদের কাছে পৌঁছে দিন।
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <Link
              href="/join"
              className="inline-flex items-center gap-2.5 rounded-full bg-marigold px-7 py-3.5 text-base font-semibold text-forest shadow-[0_20px_38px_-20px_rgba(0,0,0,0.65)] transition duration-300 hover:-translate-y-0.5 hover:bg-marigold-soft"
            >
              <Icon name="heart" className="h-5 w-5" />
              কীভাবে পাশে থাকবেন
            </Link>
            <Link
              href="/join/#photo-frame"
              className="inline-flex items-center gap-2.5 rounded-full border border-cream/25 px-7 py-3.5 text-base font-semibold text-cream transition duration-300 hover:-translate-y-0.5 hover:border-marigold/50 hover:text-marigold"
            >
              <Icon name="image" className="h-5 w-5 text-marigold" />
              প্রোফাইল ছবিতে ফ্রেম দিন
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
