import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WHY_CHOOSE_FEATURES, TESTIMONIALS } from "@/data/siteData";
import { PageHero } from "@/components/PageHero";
import { EnquiryBanner } from "@/components/EnquiryBanner";
import {
  ArrowRightIcon,
  AwardIcon,
  ClockIcon,
  ShieldCheckIcon,
  TargetIcon,
  UsersIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description:
    "Discover why parents and students choose Aakash Bright Kids in Guntur: experienced faculty, personal attention, flexible learning support, exam-focused preparation, and a safe learning environment.",
};

const FEATURE_ICONS = [
  AwardIcon,
  UsersIcon,
  ClockIcon,
  TargetIcon,
  ShieldCheckIcon,
];

export default function WhyChooseUsPage() {
  return (
    <div>
      <PageHero
        badge="Why Choose Us"
        breadcrumb="Why Choose Us"
        title="Trusted 1-on-1 Home Tuitions in Guntur — Right at Your Doorstep"
        description="Parents trust Aakash Bright Kids because we bring experienced tutors home—combining strong academics with personal care, flexibility, and safety."
      />

      {/* Five Core Pillars */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_FEATURES.map((feature, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <article
                  key={feature.title}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 ring-1 ring-amber-200">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-[#0f2942]">
                        {feature.highlight}
                      </span>
                    </div>
                    <h2 className="mt-5 text-xl font-extrabold text-[#0f2942]">
                      {feature.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                </article>
              );
            })}

            {/* Highlight Image Card */}
            <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-[#0f2942] p-7 text-white shadow-md">
              <div>
                <span className="inline-block rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                  LKG to Graduation
                </span>
                <h2 className="mt-4 text-2xl font-extrabold">
                  Every Student Deserves Personal Attention
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                  Book a personalized 1-on-1 home tuition trial in Guntur—our
                  experienced tutor comes directly to your home at your
                  convenient time.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-[#0f2942] hover:bg-amber-400 transition-colors"
                >
                  <span>Book a Home Tutor</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Environment Showcase */}
      <section className="border-y border-slate-200/80 bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#fbf9f5] p-2.5 shadow-sm">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/home-tuition-hero.jpg"
                  alt="1-on-1 home tuition session at student's home in Guntur"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800 ring-1 ring-emerald-200">
              Safe Learning at Home
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0f2942]">
              Designed for Calm Focus &amp; Parent Peace of Mind
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Because our tutors teach right at your own home in Guntur,
              students learn without travel fatigue or classroom distractions—and
              parents stay closely connected with every lesson.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {TESTIMONIALS.slice(0, 2).map((item) => (
                <div
                  key={item.author}
                  className="rounded-2xl border border-slate-200 bg-[#fbf9f5] p-4"
                >
                  <p className="font-serif text-xs leading-relaxed text-slate-700">
                    “{item.quote}”
                  </p>
                  <div className="mt-3 text-xs font-extrabold text-[#0f2942]">
                    {item.author}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EnquiryBanner />
    </div>
  );
}

