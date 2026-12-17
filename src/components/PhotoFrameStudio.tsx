"use client";

import { useCallback, useRef, useState, type ChangeEvent } from "react";
import { Icon } from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { campaign, images } from "@/data/election";

const SIZE = 1080;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("image load failed"));
    image.src = src;
  });
}

export default function PhotoFrameStudio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [hasPhoto, setHasPhoto] = useState(false);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const drawFrame = useCallback(async (photo: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = SIZE;
    canvas.height = SIZE;

    // বাংলা ফন্ট লোড করে নেওয়া, যাতে লেখা ঠিকভাবে আঁকা যায়
    try {
      await Promise.all([
        document.fonts.load('700 52px "Anek Bangla"'),
        document.fonts.load('600 30px "Hind Siliguri"'),
        document.fonts.load('500 26px "Hind Siliguri"'),
      ]);
      await document.fonts.ready;
    } catch {
      // ফন্ট না মিললেও সিস্টেম ফন্টে আঁকা হবে
    }

    // ছবি বর্গাকারে মাঝখান থেকে বসানো
    const scale = Math.max(SIZE / photo.width, SIZE / photo.height);
    const width = photo.width * scale;
    const height = photo.height * scale;
    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.drawImage(photo, (SIZE - width) / 2, (SIZE - height) / 2, width, height);

    // নিচের দিকে গাঢ় গ্রেডিয়েন্ট, যাতে নাম স্পষ্ট পড়া যায়
    const gradient = ctx.createLinearGradient(0, SIZE - 440, 0, SIZE);
    gradient.addColorStop(0, "rgba(11,42,32,0)");
    gradient.addColorStop(0.5, "rgba(11,42,32,0.74)");
    gradient.addColorStop(1, "rgba(11,42,32,0.97)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, SIZE - 440, SIZE, 440);

    // সবুজ ও মেরিগোল্ড ফ্রেম
    ctx.fillStyle = "#123d2f";
    ctx.fillRect(0, 0, SIZE, 26);
    ctx.fillRect(0, SIZE - 26, SIZE, 26);
    ctx.fillRect(0, 0, 26, SIZE);
    ctx.fillRect(SIZE - 26, 0, 26, SIZE);

    ctx.strokeStyle = "#f0a93b";
    ctx.lineWidth = 6;
    ctx.strokeRect(44, 44, SIZE - 88, SIZE - 88);

    // বাঁ দিকে প্রার্থীর গোল লোগো
    try {
      const logo = await loadImage(images.logo);
      const radius = 58;
      const cx = 112;
      const cy = 112;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 7, 0, Math.PI * 2);
      ctx.fillStyle = "#faf5ea";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(logo, cx - radius, cy - radius, radius * 2, radius * 2);
      ctx.restore();
    } catch {
      // লোগো না পাওয়া গেলেও ফ্রেম তৈরি হবে
    }

    // ডান দিকে ইউনিয়নের ব্যাজ
    const badge = "কায়েতপাড়া ইউনিয়ন";
    ctx.font = '600 26px "Anek Bangla", sans-serif';
    const badgeWidth = ctx.measureText(badge).width + 48;
    const badgeX = SIZE - 64 - badgeWidth;
    const badgeY = 72;
    const badgeHeight = 54;

    ctx.beginPath();
    ctx.roundRect(badgeX, badgeY, badgeWidth, badgeHeight, 27);
    ctx.fillStyle = "rgba(18,61,47,0.9)";
    ctx.fill();
    ctx.strokeStyle = "rgba(240,169,59,0.7)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#f8d79c";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(badge, badgeX + badgeWidth / 2, badgeY + badgeHeight / 2 + 1);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";

    // নাম, পদ ও সমর্থন
    ctx.fillStyle = "#faf5ea";
    ctx.font = '700 52px "Anek Bangla", sans-serif';
    ctx.fillText(campaign.candidateName, 84, SIZE - 198);

    ctx.fillStyle = "#f0a93b";
    ctx.font = '600 30px "Hind Siliguri", sans-serif';
    ctx.fillText(`${campaign.role} • ${campaign.union}`, 84, SIZE - 140);

    ctx.fillStyle = "rgba(250,245,234,0.74)";
    ctx.font = '500 26px "Hind Siliguri", sans-serif';
    ctx.fillText(campaign.partySupport, 84, SIZE - 86);
  }, []);

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError("");
    if (!file.type.startsWith("image/")) {
      setError("অনুগ্রহ করে JPG, PNG বা WebP ছবি নির্বাচন করুন।");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setBusy(true);
    try {
      const photo = await loadImage(objectUrl);
      await drawFrame(photo);
      setHasPhoto(true);
      setFileName(file.name);
    } catch {
      setError("ছবিটি খোলা যায়নি। অন্য একটি ছবি দিয়ে চেষ্টা করুন।");
    } finally {
      URL.revokeObjectURL(objectUrl);
      setBusy(false);
    }
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas || !hasPhoto) return;

    canvas.toBlob((blob) => {
      if (!blob) return;
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `abdus-samad-mollah-frame-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(link.href), 3000);
    }, "image/png");
  };

  const handleReset = () => {
    setHasPhoto(false);
    setFileName("");
    setError("");
    if (inputRef.current) inputRef.current.value = "";
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <section id="photo-frame" className="relative overflow-hidden border-t border-line/80 bg-sand py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="dot-grid-forest pointer-events-none absolute -left-8 top-10 h-52 w-52 opacity-60"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="ফটো ফ্রেম"
            title={
              <>
                প্রোফাইল ছবিতে <span className="text-leaf">প্রচারণার ফ্রেম</span>
              </>
            }
            description="আপনার ছবি আপলোড করুন, প্রার্থীর নাম ও স্লোগানসহ ফ্রেম তৈরি করুন—তারপর ডাউনলোড করে ফেসবুকে প্রোফাইল ছবি হিসেবে ব্যবহার করুন।"
          />
        </Reveal>

        <div className="mt-11 grid gap-7 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-10">
          {/* প্রিভিউ */}
          <Reveal>
            <div className="rounded-[2rem] border border-line bg-paper p-4 shadow-[0_30px_65px_-45px_rgba(18,61,47,0.55)] sm:p-5">
              <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-forest">
                <canvas
                  ref={canvasRef}
                  width={SIZE}
                  height={SIZE}
                  className={`h-full w-full ${hasPhoto ? "block" : "hidden"}`}
                  aria-label="তৈরি হওয়া ফ্রেমের প্রিভিউ"
                />

                {!hasPhoto ? (
                  <div className="flex h-full flex-col items-center justify-center gap-4 px-8 text-center text-cream/75">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-cream/10 text-marigold">
                      <Icon name="image" className="h-7 w-7" />
                    </span>
                    <p className="font-display text-lg font-semibold text-cream">আপনার ছবি দিন</p>
                    <p className="max-w-xs text-sm leading-[1.8] text-cream/60">
                      স্কয়ার ছবি সবচেয়ে ভালো দেখায়। ছবিটি শুধু আপনার ব্রাউজারেই প্রসেস হয়—কোথাও আপলোড হয় না।
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </Reveal>

          {/* নিয়ন্ত্রণ */}
          <Reveal delay={100}>
            <div className="rounded-[2rem] border border-line bg-paper p-6 sm:p-8">
              <h3 className="font-display text-[1.35rem] font-semibold text-ink">কীভাবে ফ্রেম তৈরি করবেন</h3>
              <ol className="mt-5 space-y-3.5 text-[15px] leading-[1.8] text-muted">
                {[
                  "নিচের বাটনে ক্লিক করে আপনার একটি স্পষ্ট ছবি নির্বাচন করুন।",
                  "ছবিটি স্বয়ংক্রিয়ভাবে বর্গাকারে বসবে এবং প্রচারণার ফ্রেম যুক্ত হবে।",
                  "পছন্দ হলে ডাউনলোড করে ফেসবুক প্রোফাইলে ব্যবহার করুন।",
                ].map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest/[0.08] font-display text-[12px] font-bold text-forest">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <input
                ref={inputRef}
                id="photo-frame-upload"
                type="file"
                accept="image/*"
                onChange={handleFile}
                className="sr-only"
              />

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <label
                  htmlFor="photo-frame-upload"
                  className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-base font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-forest-700"
                >
                  <Icon name="upload" className="h-5 w-5 text-marigold" />
                  {hasPhoto ? "অন্য ছবি দিন" : "ছবি নির্বাচন করুন"}
                </label>

                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={!hasPhoto || busy}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-marigold px-6 py-3.5 text-base font-semibold text-forest transition hover:-translate-y-0.5 hover:bg-marigold-soft disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
                >
                  <Icon name="download" className="h-5 w-5" />
                  ডাউনলোড করুন
                </button>
              </div>

              <div className="mt-3 flex min-h-6 flex-wrap items-center justify-between gap-2 text-xs text-muted">
                <span>{busy ? "ফ্রেম তৈরি হচ্ছে…" : fileName ? `নির্বাচিত: ${fileName}` : ""}</span>
                {hasPhoto ? (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 font-semibold text-forest transition hover:text-leaf"
                  >
                    <Icon name="refresh" className="h-3.5 w-3.5" />
                    রিসেট
                  </button>
                ) : null}
              </div>

              {error ? (
                <p role="alert" className="mt-3 rounded-xl bg-brick/10 px-4 py-3 text-sm text-brick">
                  {error}
                </p>
              ) : null}

              <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-line bg-cream/60 px-4 py-3.5 text-[13px] leading-[1.75] text-muted">
                <Icon name="lock" className="mt-0.5 h-4 w-4 shrink-0 text-forest/60" />
                <span>
                  আপনার ছবি কোনো সার্ভারে যায় না এবং সংরক্ষণ করা হয় না। সবকিছু আপনার ব্রাউজারেই তৈরি হয়।
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
