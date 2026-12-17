import { Icon } from "@/components/Icon";
import { campaign } from "@/data/election";

const slogans = [
  campaign.buildSlogan,
  campaign.shortSlogan,
  "সততা • জবাবদিহি • সেবা",
  `${campaign.role}: ${campaign.candidateName}`,
  campaign.partySupport,
];

export default function SloganMarquee() {
  return (
    <section
      aria-label="প্রচারণার মূল বার্তা"
      className="relative overflow-hidden border-y border-forest-900/30 bg-forest py-4 text-cream"
    >
      <div className="marquee" aria-hidden="false">
        {[0, 1].map((copy) => (
          <div key={copy} className="marquee__track" aria-hidden={copy === 1 ? "true" : undefined}>
            {slogans.map((slogan, index) => (
              <span key={`${copy}-${index}`} className="inline-flex shrink-0 items-center gap-3">
                <span className="whitespace-nowrap font-display text-[1.05rem] font-semibold tracking-wide sm:text-[1.15rem]">
                  {slogan}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-marigold text-forest"
                >
                  <Icon name="check" className="h-3 w-3" strokeWidth={2.8} />
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
