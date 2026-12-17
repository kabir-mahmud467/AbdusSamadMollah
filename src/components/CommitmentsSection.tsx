import { Icon } from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { campaign, commitments } from "@/data/election";
import { toBn } from "@/lib/format";

const toneStyles: Record<(typeof commitments)[number]["tone"], string> = {
  forest: "bg-forest text-marigold",
  marigold: "bg-marigold text-forest",
  brick: "bg-brick text-white",
};

export default function CommitmentsSection() {
  return (
    <section id="commitments" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="dot-grid-forest pointer-events-none absolute -left-8 top-8 h-48 w-48 opacity-60"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            as="h1"
            align="center"
            eyebrow="আমার অঙ্গীকার"
            title={
              <>
                জনগণের সেবায় <span className="text-leaf">৬টি অঙ্গীকার</span>
              </>
            }
            description="নির্বাচিত হলে ইউনিয়ন পরিষদের সেবা ও উন্নয়নে নিচের বিষয়গুলোকে অগ্রাধিকার দেওয়া হবে। প্রতিটি অঙ্গীকারের মূল লক্ষ্য—মানুষের জীবন সহজ করা।"
          />

          <p className="mx-auto mt-6 inline-flex w-full items-center justify-center gap-2.5 font-display text-[1.05rem] font-semibold text-forest">
            <span aria-hidden="true" className="h-px w-7 bg-marigold" />
            “{campaign.buildSlogan}”
            <span aria-hidden="true" className="h-px w-7 bg-marigold" />
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {commitments.map((commitment, index) => (
            <Reveal key={commitment.title} delay={index * 70} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-paper p-6 transition duration-300 hover:-translate-y-1.5 hover:border-forest/20 hover:shadow-[0_32px_60px_-38px_rgba(18,61,47,0.5)] sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-marigold/[0.08] transition-transform duration-500 group-hover:scale-125"
                />

                <div className="relative flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${toneStyles[commitment.tone]}`}
                  >
                    <Icon name={commitment.icon} className="h-[22px] w-[22px]" />
                  </span>
                  <span className="font-display text-[1.7rem] font-bold leading-none text-ink/15">
                    {toBn(index + 1).padStart(2, "০")}
                  </span>
                </div>

                <h3 className="relative mt-5 font-display text-[1.25rem] font-semibold leading-snug text-ink">
                  {commitment.title}
                </h3>
                <p className="relative mt-2.5 text-[15px] leading-[1.85] text-muted">{commitment.description}</p>

                <div className="relative mt-auto pt-6">
                  <span className="block h-1 w-10 rounded-full bg-marigold transition-all duration-300 group-hover:w-16" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mx-auto mt-9 flex max-w-2xl items-start justify-center gap-2.5 text-center text-[13.5px] leading-relaxed text-muted">
            <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-forest/60" />
            <span>
              উপরোক্ত বিষয়গুলো প্রচারণার মূল প্রতিশ্রুতি। বিস্তারিত ইশতেহার প্রকাশিত হলে এই সাইটে যুক্ত করা হবে।
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
