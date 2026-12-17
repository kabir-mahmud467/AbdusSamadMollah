import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { campaign, galleryItems, images } from "@/data/election";

export default function GallerySection() {
  const { poster, community } = galleryItems;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden border-y border-line/80 bg-sand py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="dot-grid-forest pointer-events-none absolute -right-8 top-10 h-56 w-56 opacity-60"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="ছবিঘর"
            title={
              <>
                ছবিতে আমাদের <span className="text-leaf">প্রচারণা</span>
              </>
            }
            description="পোস্টার, লোগো এবং মানুষের সঙ্গে আন্তরিকতার কিছু মুহূর্ত।"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* পোস্টার */}
          <Reveal className="lg:col-span-5">
            <figure className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-paper p-3 shadow-[0_32px_65px_-45px_rgba(18,61,47,0.55)]">
              <div className="overflow-hidden rounded-[1.5rem]">
                <Image
                  src={poster.src}
                  alt={poster.alt}
                  width={poster.width}
                  height={poster.height}
                  sizes="(min-width: 1024px) 480px, (min-width: 640px) 90vw, 90vw"
                  className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-auto px-3 pb-2 pt-4 sm:px-4">
                <p className="text-xs font-semibold tracking-wide text-leaf">{poster.label}</p>
                <p className="mt-1 font-display text-[1.15rem] font-semibold leading-snug text-ink">{poster.title}</p>
              </figcaption>
            </figure>
          </Reveal>

          {/* মানুষের সঙ্গে */}
          <Reveal delay={100} className="lg:col-span-4">
            <figure className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-paper p-3 shadow-[0_32px_65px_-45px_rgba(18,61,47,0.55)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] lg:aspect-auto lg:min-h-0 lg:flex-1">
                <Image
                  src={community.src}
                  alt={community.alt}
                  fill
                  sizes="(min-width: 1024px) 390px, (min-width: 640px) 90vw, 90vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-3 pb-2 pt-4 sm:px-4">
                <p className="text-xs font-semibold tracking-wide text-leaf">{community.label}</p>
                <p className="mt-1 font-display text-[1.15rem] font-semibold leading-snug text-ink">
                  {community.title}
                </p>
              </figcaption>
            </figure>
          </Reveal>

          {/* লোগো কার্ড */}
          <Reveal delay={200} className="lg:col-span-3">
            <div className="relative flex h-full min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-forest p-6 text-center text-cream shadow-[0_32px_65px_-45px_rgba(18,61,47,0.75)]">
              <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-35" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full border border-cream/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-14 h-48 w-48 rounded-full bg-forest-700/70 blur-2xl"
              />

              <Image
                src={images.logo}
                alt={`${campaign.buildSlogan} — ${campaign.candidatePossessive} প্রচারণা লোগো`}
                width={500}
                height={500}
                sizes="(min-width: 1024px) 200px, 45vw"
                className="relative h-40 w-40 rounded-full object-cover shadow-[0_24px_45px_-20px_rgba(0,0,0,0.7)] ring-4 ring-marigold/55 sm:h-44 sm:w-44 lg:h-36 lg:w-36 xl:h-44 xl:w-44"
              />

              <p className="relative mt-6 font-display text-[1.45rem] font-bold leading-snug text-cream">
                গড়ে তুলবো
                <br />
                <span className="text-marigold">আমাদের কায়েতপাড়া</span>
              </p>
              <p className="relative mt-2.5 text-[13px] leading-relaxed text-cream/65">
                প্রচারণার মূল বার্তা ও লোগো
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
