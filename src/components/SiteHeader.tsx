"use client";

import { useCallback, useEffect, useState } from "react";
import { campaign, navItems } from "@/data/election";
import { Icon } from "@/components/Icon";
import Logo from "@/components/Logo";
import { toBn } from "@/lib/format";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  const closeMenu = useCallback(() => setOpen(false), []);

  // স্ক্রলে হেডারের ছায়া ও বর্তমানে দেখা হচ্ছে এমন সেকশন শনাক্ত করা
  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.slice(1));

    const onScroll = () => {
      setScrolled(window.scrollY > 10);

      let current = "";
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 170) {
          current = id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // মোবাইল মেনু খোলা থাকলে পেছনের পেজ স্ক্রল বন্ধ ও Escape কী-তে বন্ধ
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* উপরের পট্টি */}
      <div className="bg-forest text-cream/90">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-5 text-[12px] sm:px-8">
          <p className="flex min-w-0 items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-marigold" />
            <span className="truncate">{campaign.partySupport}</span>
          </p>
          <p className="hidden shrink-0 items-center gap-1.5 text-cream/70 lg:flex">
            <Icon name="mapPin" className="h-3.5 w-3.5" />
            {campaign.union}, {campaign.upazila}, {campaign.district}
          </p>
        </div>
      </div>

      {/* মূল নেভিগেশন */}
      <div
        className={`relative z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-line bg-cream/95 shadow-[0_18px_45px_-32px_rgba(18,61,47,0.55)] backdrop-blur-md"
            : "border-transparent bg-cream"
        }`}
      >
        <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <a
            href="#top"
            aria-label={`${campaign.candidateName} — শুরুতে ফিরে যান`}
            className="min-w-0 shrink rounded-2xl"
            onClick={closeMenu}
          >
            <Logo />
          </a>

          <nav aria-label="প্রধান মেনু" className="hidden shrink-0 items-center gap-1 xl:flex">
            {navItems.map((item) => {
              const id = item.href.slice(1);
              const isActive = active === id;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${
                    isActive
                      ? "bg-forest/[0.07] text-forest"
                      : "text-ink/70 hover:bg-forest/[0.05] hover:text-forest"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-4 -bottom-[19px] h-[2.5px] rounded-full bg-marigold transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#join"
              className="hidden items-center gap-2 rounded-full bg-marigold px-5 py-2.5 text-[15px] font-semibold text-forest shadow-[0_10px_24px_-14px_rgba(240,169,59,0.9)] transition hover:-translate-y-0.5 hover:bg-marigold-soft xl:inline-flex"
            >
              <Icon name="heart" className="h-4 w-4" />
              পাশে থাকুন
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 bg-paper text-forest transition hover:border-forest/30 hover:bg-white xl:hidden"
            >
              <Icon name={open ? "close" : "menu"} className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      {/* মোবাইল মেনু */}
      {open ? (
        <>
          <button
            type="button"
            aria-label="মেনু বন্ধ করুন"
            tabIndex={-1}
            onClick={closeMenu}
            className="fixed inset-0 z-30 cursor-default bg-ink/35 backdrop-blur-[2px] xl:hidden"
          />
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-7.25rem)] overflow-y-auto border-b border-line bg-cream px-5 pb-8 pt-4 shadow-[0_35px_60px_-25px_rgba(11,42,32,0.5)] sm:px-8 xl:hidden"
          >
            <nav aria-label="মোবাইল মেনু" className="mx-auto flex max-w-7xl flex-col">
              {navItems.map((item, index) => {
                const id = item.href.slice(1);
                const isActive = active === id;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between border-b border-line/70 py-3.5 font-display text-lg font-semibold transition-colors ${
                      isActive ? "text-forest" : "text-ink/80 hover:text-forest"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-6 text-sm font-medium text-muted">
                        {toBn(index + 1).padStart(2, "০")}
                      </span>
                      {item.label}
                    </span>
                    <Icon name="arrowUpRight" className="h-4 w-4 text-muted" />
                  </a>
                );
              })}
            </nav>

            <div className="mx-auto mt-6 max-w-7xl">
              <a
                href="#join"
                onClick={closeMenu}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 font-semibold text-cream transition hover:bg-forest-700"
              >
                <Icon name="heart" className="h-4 w-4 text-marigold" />
                এই যাত্রায় পাশে থাকুন
              </a>
              <p className="mt-4 text-center text-xs leading-relaxed text-muted">
                {campaign.partySupport} • {campaign.union}, {campaign.upazila}
              </p>
            </div>
          </div>
        </>
      ) : null}
    </header>
  );
}
