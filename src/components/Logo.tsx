import Image from "next/image";
import { campaign, images } from "@/data/election";

type LogoProps = {
  light?: boolean;
  className?: string;
  subtitle?: string;
};

/** হেডার ও ফুটারের ব্র্যান্ড — প্রার্থীর ছবি ও নাম */
export default function Logo({ light = false, className = "", subtitle }: LogoProps) {
  return (
    <span className={`inline-flex min-w-0 items-center gap-2.5 sm:gap-3 ${className}`}>
      <span
        className={`relative inline-flex h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 sm:h-12 sm:w-12 ${
          light ? "ring-marigold/60" : "ring-forest/15"
        }`}
      >
        <Image
          src={images.avatar}
          alt=""
          width={360}
          height={360}
          sizes="48px"
          className="h-full w-full object-cover"
        />
      </span>

      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`font-display text-[1.02rem] font-bold leading-[1.2] min-[380px]:text-[1.1rem] sm:text-[1.3rem] ${
            light ? "text-cream" : "text-ink"
          }`}
        >
          {campaign.candidateName}
        </span>
        <span
          className={`mt-1.5 text-[10px] font-medium leading-tight sm:text-[11px] ${
            light ? "text-cream/60" : "text-muted"
          }`}
        >
          {subtitle ?? `${campaign.role} • ${campaign.union}`}
        </span>
      </span>
    </span>
  );
}
