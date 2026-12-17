import { Icon, type IconName } from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ShareButton from "@/components/ShareButton";
import { toBn } from "@/lib/format";

const actions: { title: string; description: string; icon: IconName }[] = [
  {
    title: "বার্তা পৌঁছে দিন",
    description:
      "পরিবার, বন্ধু ও প্রতিবেশীর সঙ্গে এই সাইটের লিংক শেয়ার করুন, যাতে সবাই প্রার্থীর পরিচিতি ও অঙ্গীকার জানতে পারেন।",
    icon: "share",
  },
  {
    title: "ভোটের দিন সাথে থাকুন",
    description:
      "নিজের ওয়ার্ডের ভোটকেন্দ্রে নির্ধারিত সময়ে ভোট দিন। প্রবীণ ও অসচ্ছল ভোটারদের কেন্দ্রে যেতে সাহায্য করুন।",
    icon: "checkCircle",
  },
  {
    title: "শুভকামনা জানান",
    description: "আপনার দোয়া, ভালোবাসা ও শুভকামনাই আমাদের সবচেয়ে বড় শক্তি।",
    icon: "heart",
  },
];

export default function JoinSection() {
  return (
    <section id="join" className="relative overflow-hidden bg-forest py-20 text-cream sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="dot-grid absolute right-0 top-0 h-72 w-72 opacity-45" />
        <div className="dot-grid absolute bottom-0 left-0 h-56 w-56 opacity-30" />
        <div className="absolute -left-28 top-10 h-80 w-80 rounded-full border border-cream/[0.07]" />
        <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-forest-700/60 blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            as="h1"
            light
            align="center"
            eyebrow="পাশে থাকুন"
            title={
              <>
                এই সেবার যাত্রায় <span className="text-marigold">আপনিও থাকুন</span>
              </>
            }
            description="নির্বাচনী প্রচারণায় আপনার সহযোগিতা ও শুভকামনাই আমাদের শক্তি। ঘরের মানুষকে সঙ্গে নিয়ে ভোটের দিন সঠিক সিদ্ধান্ত নিন এবং এই বার্তা চারপাশে পৌঁছে দিন।"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {actions.map((action, index) => (
            <Reveal key={action.title} delay={index * 80} className="h-full">
              <div className="flex h-full flex-col rounded-[1.75rem] border border-cream/10 bg-cream/[0.05] p-6 transition duration-300 hover:-translate-y-1 hover:border-marigold/30 hover:bg-cream/[0.08] sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-marigold/15 text-marigold">
                    <Icon name={action.icon} className="h-[22px] w-[22px]" />
                  </span>
                  <span className="font-display text-[1.7rem] font-bold leading-none text-cream/15">
                    {toBn(index + 1).padStart(2, "০")}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[1.25rem] font-semibold leading-snug text-cream">
                  {action.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.85] text-cream/65">{action.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <div className="mt-10 flex flex-col items-center">
            <ShareButton />
            <p className="mt-2 max-w-md text-center text-[13px] leading-relaxed text-cream/50">
              বাটনে ক্লিক করলে ফোন বা কম্পিউটারের শেয়ার মেনু খুলবে; সাপোর্ট না থাকলে পেজের লিংক কপি হয়ে যাবে।
            </p>
            <a
              href="#photo-frame"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-2.5 text-sm font-semibold text-cream transition hover:-translate-y-0.5 hover:border-marigold/50 hover:text-marigold"
            >
              <Icon name="image" className="h-4 w-4 text-marigold" />
              প্রোফাইল ছবিতে ফ্রেম দিন
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
