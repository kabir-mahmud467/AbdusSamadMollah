import Image from "next/image";
import FaqAccordion from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { campaign, faqs, images } from "@/data/election";

export default function FaqSection() {
  return (
    <section id="faq" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full border border-forest/[0.05]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-14">
          {/* বাঁ পাশ */}
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="প্রশ্নোত্তর"
              title={
                <>
                  আপনার মনে যা <span className="text-leaf">আসতে পারে</span>
                </>
              }
              description="প্রার্থী, ভোটের সময় ও প্রচারণায় অংশ নেওয়া নিয়ে সাধারণ কিছু প্রশ্নের উত্তর।"
            />

            <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-line bg-paper shadow-[0_28px_60px_-45px_rgba(18,61,47,0.5)]">
              <div className="relative overflow-hidden bg-forest p-6 text-cream">
                <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-35" />
                <div className="relative flex items-center gap-4">
                  <span className="inline-flex h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-marigold/60">
                    <Image
                      src={images.avatar}
                      alt=""
                      width={360}
                      height={360}
                      sizes="56px"
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <div>
                    <p className="font-display text-[1.15rem] font-semibold leading-snug text-cream">
                      {campaign.candidateName}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-cream/65">
                      {campaign.role} • {campaign.union}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-marigold/20 text-forest">
                    <Icon name="clock" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-[1rem] font-semibold leading-snug text-ink">
                      ভোটগ্রহণের সময় (সাধারণত)
                    </p>
                    <p className="mt-0.5 text-[15px] font-medium text-muted">সকাল ৮টা – বিকেল ৪টা</p>
                  </div>
                </div>

                <p className="mt-4 border-t border-dashed border-line pt-4 text-[13px] leading-[1.8] text-muted">
                  নির্বাচনের তারিখ, ভোটকেন্দ্র ও প্রতীক সংক্রান্ত চূড়ান্ত তথ্যের জন্য নির্বাচন কমিশনের ঘোষণা অনুসরণ
                  করুন।
                </p>
              </div>
            </div>
          </Reveal>

          {/* ডান পাশ */}
          <Reveal delay={120}>
            <FaqAccordion items={faqs} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
