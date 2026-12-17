import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { aboutParagraphs, campaign, galleryItems, identityFacts, images } from "@/data/election";

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full border border-forest/[0.05]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          {/* পোস্টার */}
          <Reveal>
            <div className="relative mx-auto w-full max-w-[460px] px-1 sm:px-0">
              <div
                aria-hidden="true"
                className="absolute -inset-4 -z-10 -rotate-2 rounded-[2.5rem] bg-marigold/25 sm:-inset-5"
              />

              <figure className="relative overflow-hidden rounded-[2rem] border border-line bg-paper p-3 shadow-[0_38px_75px_-48px_rgba(18,61,47,0.6)]">
                <div className="overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={galleryItems.poster.src}
                    alt={galleryItems.poster.alt}
                    width={galleryItems.poster.width}
                    height={galleryItems.poster.height}
                    sizes="(min-width: 1024px) 440px, (min-width: 640px) 460px, 90vw"
                    className="h-auto w-full"
                  />
                </div>
              </figure>

              <span className="absolute -top-5 right-1 inline-flex h-20 w-20 overflow-hidden rounded-full ring-4 ring-cream shadow-[0_16px_30px_-16px_rgba(11,42,32,0.65)] sm:-right-5 sm:-top-7 sm:h-24 sm:w-24">
                <Image
                  src={images.logo}
                  alt=""
                  width={500}
                  height={500}
                  sizes="96px"
                  className="h-full w-full object-cover"
                />
              </span>
            </div>
          </Reveal>

          {/* পরিচিতি */}
          <Reveal delay={120}>
            <SectionHeading
              as="h1"
              eyebrow="পরিচিতি"
              title={
                <>
                  মানুষের সেবায়, <span className="text-leaf">আস্থার সাথে</span>
                </>
              }
            />

            <div className="mt-6 space-y-4 text-pretty text-[1.03rem] leading-[1.95] text-muted sm:text-[1.075rem]">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {identityFacts.map((fact) => (
                <div key={fact.label} className="bg-paper px-5 py-4">
                  <dt className="text-xs font-semibold tracking-wide text-muted">{fact.label}</dt>
                  <dd className="mt-1 font-display text-[1.05rem] font-semibold leading-snug text-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                href="/commitments"
                className="group inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-[15px] font-semibold text-cream transition duration-300 hover:-translate-y-0.5 hover:bg-forest-700"
              >
                অঙ্গীকারগুলো দেখুন
                <Icon name="arrowRight" className="h-4 w-4 text-marigold transition-transform group-hover:translate-x-1" />
              </Link>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-muted">
                <Icon name="checkCircle" className="h-4 w-4 shrink-0 text-leaf" />
                {campaign.partySupport}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
