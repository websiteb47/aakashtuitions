import type { Metadata } from "next";
import Link from "next/link";
import { METHODOLOGY_PILLARS } from "@/data/siteData";
import { PageHero } from "@/components/PageHero";
import { EnquiryBanner } from "@/components/EnquiryBanner";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Teaching Methodology",
  description:
    "Explore the 6-pillar teaching methodology at Aakash Bright Kids, Guntur: concept-based teaching, individual attention, practice sessions, regular assessments, student progress tracking, and doubt clarification.",
};

export default function MethodologyPage() {
  return (
    <div>
      <PageHero
        badge="Teaching Methodology"
        breadcrumb="Teaching Methodology"
        title="How We Turn Concepts Into Lasting Confidence"
        description="Our structured 6-stage learning cycle ensures students in both Telugu and English mediums master fundamentals, practice consistently, and clear every doubt."
      />

      {/* 6 Pillars Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {METHODOLOGY_PILLARS.map((pillar) => (
              <article
                key={pillar.step}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0f2942] text-sm font-extrabold text-amber-300">
                      {pillar.step}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Pillar {pillar.step}
                    </span>
                  </div>
                  <h2 className="mt-5 text-xl font-extrabold text-[#0f2942]">
                    {pillar.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {pillar.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {pillar.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Rhythm */}
      <section className="border-y border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
              Weekly Study Rhythm
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0f2942]">
              Consistent Habits Every Week
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                label: "Monday – Thursday",
                title: "Concept Teaching & Guided Practice",
                detail:
                  "New topics taught from first principles at home with bilingual explanation, clear examples, and daily notebook checks.",
              },
              {
                label: "Friday",
                title: "Revision & Doubt Clarification",
                detail:
                  "Dedicated home revision session to revisit tricky problems and strengthen weak areas before testing.",
              },
              {
                label: "Saturday / Sunday",
                title: "Home Tests & Progress Updates",
                detail:
                  "Chapter tests, model papers, and direct parent progress updates to keep every student steadily on track.",
              },
            ].map((block) => (
              <div
                key={block.label}
                className="rounded-2xl border border-slate-200 bg-[#fbf9f5] p-6"
              >
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                  {block.label}
                </div>
                <h3 className="mt-2 text-lg font-extrabold text-[#0f2942]">
                  {block.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {block.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f2942] px-6 py-3 text-sm font-bold text-white hover:bg-[#193e63] transition-colors"
            >
              <span>Browse Home Tuition Programs</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <EnquiryBanner />
    </div>
  );
}

