import { Icon, type IconName } from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { campaign, contact } from "@/data/election";

type ContactCard = {
  icon: IconName;
  label: string;
  value: string;
  hint: string;
  href: string;
  external?: boolean;
  action: string;
};

const cards: ContactCard[] = [
  {
    icon: "facebook",
    label: "ফেসবুক পেজ",
    value: contact.facebookLabel,
    hint: "প্রচারণার সর্বশেষ খবর, ছবি ও কর্মসূচি",
    href: contact.facebook,
    external: true,
    action: "পেজ দেখুন",
  },
  {
    icon: "phone",
    label: "মোবাইল",
    value: contact.phoneDisplay,
    hint: "কল করতে ট্যাপ করুন",
    href: contact.phoneHref,
    action: "কল করুন",
  },
  {
    icon: "mail",
    label: "ইমেইল",
    value: contact.email,
    hint: "প্রস্তাব, সহযোগিতা বা মতামত পাঠান",
    href: `mailto:${contact.email}`,
    action: "ইমেইল করুন",
  },
  {
    icon: "mapPin",
    label: "এলাকা",
    value: contact.location,
    hint: "গুগল ম্যাপে অবস্থান দেখুন",
    href: contact.mapsUrl,
    external: true,
    action: "ম্যাপে দেখুন",
  },
];

export default function ContactSection() {
  return (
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
            as="h1"
            eyebrow="যোগাযোগ"
            title={
              <>
                আমাদের সঙ্গে <span className="text-leaf">যোগাযোগ করুন</span>
              </>
            }
            description="প্রচারণা, সহযোগিতা বা যেকোনো মতামত—ফেসবুক পেজ, মোবাইল ও ইমেইলে সরাসরি জানাতে পারেন।"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {cards.map((card, index) => (
            <Reveal key={card.label} delay={index * 70} className="h-full">
              <a
                href={card.href}
                {...(card.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-paper p-6 transition duration-300 hover:-translate-y-1.5 hover:border-forest/20 hover:shadow-[0_32px_60px_-38px_rgba(18,61,47,0.5)] sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-marigold/[0.08] transition-transform duration-500 group-hover:scale-125"
                />

                <div className="relative flex items-center justify-between gap-4">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest text-marigold">
                    <Icon name={card.icon} className="h-[22px] w-[22px]" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted">{card.label}</span>
                </div>

                <p className="relative mt-5 break-words font-display text-[1.2rem] font-semibold leading-snug text-ink">
                  {card.value}
                </p>
                <p className="relative mt-1.5 text-sm leading-[1.8] text-muted">{card.hint}</p>

                <span className="relative mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-forest">
                  {card.action}
                  <Icon
                    name={card.external ? "arrowUpRight" : "arrowRight"}
                    className="h-4 w-4 text-marigold transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-forest p-7 text-cream sm:p-10">
            <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-30" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full border-[26px] border-cream/[0.05]"
            />

            <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2.5 text-sm font-semibold text-marigold">
                  <span aria-hidden="true" className="h-px w-7 bg-marigold/70" />
                  সরাসরি কথা বলুন
                </p>
                <h2 className="mt-3 text-balance font-display text-[1.75rem] font-bold leading-[1.35] sm:text-[2.15rem]">
                  আপনার এলাকার সমস্যা, পরামর্শ বা সহযোগিতার কথা জানান
                </h2>
                <p className="mt-3 text-[15px] leading-[1.85] text-cream/70">
                  {campaign.partySupport}। প্রচারণার যেকোনো তথ্য বা সহযোগিতার জন্য সরাসরি কল করুন অথবা ইমেইল করুন।
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-marigold px-6 py-3.5 text-base font-semibold text-forest transition hover:-translate-y-0.5 hover:bg-marigold-soft"
                >
                  <Icon name="phone" className="h-5 w-5" />
                  {contact.phoneDisplay}
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-cream/25 px-6 py-3.5 text-base font-semibold text-cream transition hover:-translate-y-0.5 hover:border-marigold/50 hover:text-marigold"
                >
                  <Icon name="mail" className="h-5 w-5" />
                  ইমেইল করুন
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
