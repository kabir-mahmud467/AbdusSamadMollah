"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { campaign } from "@/data/election";

/**
 * ব্রাউজারের শেয়ার মেনু খোলে (সাপোর্ট থাকলে), না থাকলে পেজের লিংক কপি করে।
 * কোনো ব্যাকএন্ড বা ফর্ম লাগে না।
 */
export default function ShareButton() {
  const [status, setStatus] = useState("");
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const showStatus = (message: string) => {
    setStatus(message);
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setStatus(""), 4500);
  };

  const handleShare = async () => {
    const shareData = {
      title: `${campaign.candidateName} — ${campaign.role}`,
      text: `${campaign.mainSlogan}। ${campaign.candidateName}, ${campaign.role}, ${campaign.union}।`,
      url: window.location.href,
    };

    if (typeof navigator.share === "function") {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        // ব্যবহারকারী নিজে শেয়ার বাতিল করলে কিছু দেখানোর দরকার নেই
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareData.url);
      showStatus("লিংক কপি হয়েছে—এখন বন্ধুদের পাঠিয়ে দিন।");
    } catch {
      showStatus("লিংক কপি করা যায়নি। ব্রাউজারের ঠিকানার ঘর থেকে লিংকটি কপি করুন।");
    }
  };

  return (
    <div className="flex flex-col items-center gap-2.5">
      <button
        type="button"
        onClick={handleShare}
        className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-marigold px-7 py-4 text-base font-semibold text-forest shadow-[0_20px_38px_-20px_rgba(0,0,0,0.65)] transition duration-300 hover:-translate-y-0.5 hover:bg-marigold-soft"
      >
        <Icon name="share" className="h-5 w-5" />
        এই বার্তা শেয়ার করুন
      </button>
      <p role="status" aria-live="polite" className="min-h-5 text-center text-sm text-cream/75">
        {status}
      </p>
    </div>
  );
}
