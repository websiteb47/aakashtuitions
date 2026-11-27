import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FACULTY_PROFILES, METHODOLOGY_PILLARS, SITE_INFO } from "@/data/siteData";
import { PageHero } from "@/components/PageHero";
import { EnquiryBanner } from "@/components/EnquiryBanner";
import {
  ArrowRightIcon,
  AwardIcon,
  CheckCircleIcon,
  LightbulbIcon,
  TargetIcon,
  UsersIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Aakash Bright Kids home tuitions in Guntur—our vision, mission, teaching methodology, key strengths, and verified home tutors.",
};

export default function AboutPage() {
  return (
    <div>
      <PageHero
        badge="About Aakash Bright Kids"
        breadcrumb="About Us"
        title="Nurturing Strong Foundations With 1-on-1 Home Tuitions in Guntur"
        description="From joyful LKG beginnings to Graduation and competitive exams like IIT-JEE and IIIT, Aakash Bright Kids brings verified tutors right to your home."
      />

      {/* About Our Home Tuition Service */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                About Our Home Tuitions
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0f2942]">
                A Trusted Home Learning Partner for Every Stage of Education
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Aakash Bright Kids was founded in{" "}
                <strong>{SITE_INFO.locationShort}</strong> with a clear purpose:
                to give students personalized 1-on-1 mentoring inside the calm,
                safe comfort of their own home—where true understanding comes
                before memorization.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Whether a young child needs patient guidance in{" "}
                <strong>LKG &amp; UKG</strong>, a school learner wants stronger
                grades in <strong>Classes 1–10</strong>, an{" "}
                <strong>Intermediate or Degree</strong> student seeks deeper
                subject clarity, or an aspirant is targeting{" "}
                <strong>IIT-JEE, IIIT, and other competitive exams</strong>, our
                mentors meet each student where they are.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                We proudly support both{" "}
                <strong>Telugu and English medium</strong> learners so students
                can master core concepts comfortably and communicate with
                confidence in exams.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2.5 shadow-md">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/gallery-faculty.jpg"
                    alt="Faculty members at Aakash Bright Kids"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="border-y border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-[#fbf9f5] p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0f2942] text-amber-300">
                <LightbulbIcon className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-2xl font-extrabold text-[#0f2942]">
                Our Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                To be Guntur&apos;s most trusted home tuition network where
                every learner—from kindergarten to graduation—develops deep
                conceptual clarity, independent thinking, and the confidence to
                excel in school, university, and competitive exams.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-[#fbf9f5] p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500 text-[#0f2942]">
                <TargetIcon className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-2xl font-extrabold text-[#0f2942]">
                Our Mission
              </h2>
              <ul className="mt-3 space-y-2.5 text-base text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    Deliver concept-first instruction across Telugu and English
                    mediums.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    Provide dedicated 1-on-1 home tutors so every student
                    receives undivided attention and instant doubt resolution.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    Partner closely with parents through regular assessments and
                    honest progress tracking.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Methodology Summary */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                How We Teach
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0f2942]">
                Our Teaching Methodology
              </h2>
              <p className="mt-2 max-w-2xl text-base text-slate-600">
                A proven six-step cycle combining clarity, guided practice, and
                consistent evaluation.
              </p>
            </div>
            <Link
              href="/methodology"
              className="inline-flex items-center gap-2 self-start rounded-xl bg-[#0f2942] px-5 py-3 text-sm font-bold text-white hover:bg-[#193e63] transition-colors"
            >
              <span>Full Methodology Details</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {METHODOLOGY_PILLARS.map((pillar) => (
              <div
                key={pillar.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600">
                  Step {pillar.step}
                </span>
                <h3 className="mt-2 text-lg font-extrabold text-[#0f2942]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pillar.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Strengths */}
      <section className="border-y border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800 ring-1 ring-emerald-200">
              Our Strengths
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0f2942]">
              Why Families Across Guntur Stay With Us Year After Year
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Complete Academic Continuity",
                text: "Seamless support from LKG & UKG through School, Intermediate, Degree, and Competitive Exams.",
              },
              {
                title: "Bilingual Instruction",
                text: "Dedicated clarity in both Telugu and English mediums without leaving students confused by terminology.",
              },
              {
                title: "Parent Transparency",
                text: "Regular test scores, attendance follow-ups, and one-on-one parent discussions on improvement areas.",
              },
              {
                title: "Safe Learning at Home",
                text: "Verified tutors teach right at your home—giving parents complete peace of mind and zero travel hassle.",
              },
            ].map((strength) => (
              <div
                key={strength.title}
                className="rounded-2xl border border-slate-200 bg-[#fbf9f5] p-6"
              >
                <AwardIcon className="h-6 w-6 text-amber-600" />
                <h3 className="mt-3 text-base font-extrabold text-[#0f2942]">
                  {strength.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {strength.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Details */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                Faculty Details
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0f2942]">
                Our Subject Faculty Wings
              </h2>
              <p className="mt-2 max-w-2xl text-base text-slate-600">
                Experienced educators organized by academic wing so every age
                group receives specialized mentoring.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-[#0f2942] hover:bg-slate-50"
            >
              <span>Book a Home Tutor</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {FACULTY_PROFILES.map((faculty) => (
              <div
                key={faculty.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0f2942] text-amber-300">
                      <UsersIcon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-lg font-extrabold text-[#0f2942]">
                        {faculty.name}
                      </h3>
                      <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                        {faculty.role}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200">
                    {faculty.experience}
                  </span>
                </div>
                <p className="mt-4 text-xs font-semibold text-slate-500">
                  Qualifications: {faculty.qualification}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {faculty.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquiryBanner />
    </div>
  );
}

