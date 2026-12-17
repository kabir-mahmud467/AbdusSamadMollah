import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  /** পেজের প্রথম শিরোনাম হলে h1, না হলে h2 */
  as?: "h1" | "h2";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  as = "h2",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  const Heading = as;

  return (
    <div className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}>
      <p
        className={`flex items-center gap-3 text-sm font-semibold tracking-[0.02em] ${
          centered ? "justify-center" : ""
        } ${light ? "text-marigold" : "text-forest"}`}
      >
        <span aria-hidden="true" className={`h-px w-7 ${light ? "bg-marigold/70" : "bg-forest/40"}`} />
        {eyebrow}
        {centered ? (
          <span aria-hidden="true" className={`h-px w-7 ${light ? "bg-marigold/70" : "bg-forest/40"}`} />
        ) : null}
      </p>

      <Heading
        className={`mt-4 text-balance font-display text-[2rem] font-bold leading-[1.25] tracking-[-0.01em] sm:text-[2.5rem] lg:text-[2.85rem] ${
          light ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </Heading>

      {description ? (
        <p
          className={`mt-4 text-pretty text-base leading-[1.85] sm:text-[1.075rem] ${
            light ? "text-cream/70" : "text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
