import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { programItems } from "@/data/election";
import { toBn } from "@/lib/format";

export default function GallerySection() {
  return (
    <section
      id="programs"
      className="relative overflow-hidden border-y border-line/80 bg-sand py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="dot-grid-forest pointer-events-none absolute -right-8 top-10 h-56 w-56 opacity-60"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            as="h1"
            eyebrow="কর্মসূচি"
            title={
              <>
                কর্মসূচিতে <span className="text-leaf">কায়েতপাড়ার পাশে</span>
              </>
            }
            description="শিক্ষার্থীদের ফুলেল শুভেচ্ছা, ক্রীড়া প্রতিযোগিতা, মসজিদে শুভেচ্ছা বিনিময় ও ফ্রি চক্ষু শিবির—বিভিন্ন আয়োজনে মানুষের পাশে থাকার মুহূর্তগুলো।"
          />
        </Reveal>

        {/* ছবিগুলো নিজস্ব অনুপাতে সম্পূর্ণ দেখা যায়, কোনো অংশ কাটা পড়ে না */}
        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {programItems.map((item, index) => (
            <Reveal
              key={item.src}
              delay={(index % 3) * 80}
              className="mb-5 break-inside-avoid"
            >
              <figure className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-paper p-3 shadow-[0_32px_65px_-45px_rgba(18,61,47,0.55)] transition duration-300 hover:-translate-y-1 hover:border-forest/20 hover:shadow-[0_36px_70px_-40px_rgba(18,61,47,0.6)]">
                <div className="overflow-hidden rounded-[1.35rem] bg-sand">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw"
                    className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>

                <figcaption className="px-3 pb-2 pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full bg-forest/[0.07] px-3 py-1 text-xs font-semibold text-forest">
                      {item.label}
                    </span>
                    <span className="font-display text-sm font-bold text-ink/20">
                      {toBn(index + 1).padStart(2, "০")}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-[1.15rem] font-semibold leading-snug text-ink sm:text-[1.2rem]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.8] text-muted">{item.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
