import Image from "next/image";
import Link from "next/link";
import {
  COURSE_CATEGORIES,
  HOME_WHY_CHOOSE_US,
  SITE_INFO,
  TESTIMONIALS,
  getWhatsAppLink,
} from "@/data/siteData";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  FeatureIcon,
  GraduationCapIcon,
  MapPinIcon,
  PhoneIcon,
  SparklesIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { EnquiryBanner } from "@/components/EnquiryBanner";

export default function HomePage() {
  return (
    <div>
      {/* 1. Main Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f2942] via-[#153658] to-[#0b1f33] text-white">
        <div
          className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 ring-1 ring-amber-400/30">
              <SparklesIcon className="h-3.5 w-3.5" />
              <span>Aakash Bright Kids • {SITE_INFO.locationShort}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              Learning from LKG to Graduation &amp; Competitive Exams
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Trusted <strong>1-on-1 home tuitions</strong> across Guntur for{" "}
              <strong className="font-semibold text-white">
                Telugu &amp; English Medium
              </strong>{" "}
              students. Verified home tutors visit your home with personalized
              attention and regular progress reports.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-extrabold text-[#0f2942] shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-colors"
              >
                <span>Enquiry / Contact Us</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/15 transition-colors"
              >
                <span>Explore Courses</span>
              </Link>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
              <div>
                <div className="text-xl font-extrabold text-amber-300">
                  LKG – PG
                </div>
                <div className="text-xs text-slate-300">
                  Complete Academic Journey
                </div>
              </div>
              <div>
                <div className="text-xl font-extrabold text-amber-300">
                  IIT-JEE &amp; IIIT
                </div>
                <div className="text-xs text-slate-300">
                  Competitive Exam Tracks
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-xl font-extrabold text-amber-300">
                  Telugu / English
                </div>
                <div className="text-xs text-slate-300">
                  Dual-Medium Clarity
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2 shadow-2xl">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/home-tuition-hero.jpg"
                  alt="Home tutor teaching student one-on-one at home for Aakash Bright Kids"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
              <div className="mt-2 flex items-center justify-between rounded-2xl bg-[#0b1f33]/90 px-4 py-3 text-xs">
                <div className="flex items-center gap-2 text-slate-200">
                  <MapPinIcon className="h-4 w-4 text-amber-400" />
                  <span>Guntur • 1-on-1 Home Tuitions</span>
                </div>
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-bold text-amber-300 hover:underline"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Introduction about Aakash Bright Kids */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                Welcome to Aakash Bright Kids
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
                Building Confident Learners, Step by Step
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Serving families across <strong>Guntur</strong>, Aakash Bright
                Kids is a dedicated <strong>home tuition service</strong>{" "}
                committed to nurturing curiosity, discipline, and academic
                excellence right at your doorstep—from joyful{" "}
                <strong>LKG &amp; UKG</strong> foundations to{" "}
                <strong>
                  School Education, Intermediate, Degree &amp; Graduation
                </strong>
                , and competitive exams like <strong>IIT-JEE &amp; IIIT</strong>.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                With dedicated 1-on-1 tutors for both{" "}
                <strong>Telugu and English medium</strong> students, our
                teachers ensure that language is never a barrier to mastering
                Mathematics, Science, Languages, or Commerce.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "LKG to Graduation at your home",
                  "Dedicated Telugu & English medium tutors",
                  "Weekly home tests & parent feedback",
                  "Zero commute & flexible visit timings",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0f2942] ring-1 ring-slate-200"
                  >
                    <CheckCircleIcon className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0f2942] px-5 py-3 text-sm font-bold text-white hover:bg-[#193e63] transition-colors"
                >
                  <span>More About Us</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/methodology"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#0f2942] hover:bg-slate-50 transition-colors"
                >
                  <span>Our Teaching Methodology</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <Image
                      src="/images/gallery-teaching.jpg"
                      alt="Teacher giving individual attention to student notebook"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  </div>
                  <p className="px-2 py-2.5 text-xs font-semibold text-slate-600">
                    Personal notebook checks &amp; guided doubt clarification
                  </p>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:translate-y-6">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <Image
                      src="/images/gallery-student-activity.jpg"
                      alt="Students participating in mentored learning activity"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  </div>
                  <p className="px-2 py-2.5 text-xs font-semibold text-slate-600">
                    Active foundation learning for young minds
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Course Categories Overview */}
      <section className="border-y border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                Academic Programs
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
                Course Categories Overview
              </h2>
              <p className="mt-2 max-w-2xl text-base text-slate-600">
                Structured programs tailored for every grade and goal—available
                in both Telugu and English mediums.
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 self-start rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-[#0f2942] hover:bg-amber-400 transition-colors"
            >
              <span>View All Courses</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COURSE_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#fbf9f5] p-6 transition-all hover:border-amber-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f2942] text-amber-300">
                      <GraduationCapIcon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0f2942] ring-1 ring-slate-200">
                      {category.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold text-[#0f2942]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {category.subtitle}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-slate-200/80 pt-3">
                    {category.courses.map((course) => (
                      <li
                        key={course.id}
                        className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                        <span>{course.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <Link
                    href={`/courses#${category.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0f2942] hover:text-amber-700 transition-colors"
                  >
                    <span>Explore {category.title}</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us? */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
              Why Choose Us?
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
              What Makes Aakash Bright Kids Different
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Every child learns differently. Our focus on clarity, personal
              care, and steady testing turns effort into lasting confidence.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_WHY_CHOOSE_US.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 ring-1 ring-amber-200">
                  <FeatureIcon name={item.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-[#0f2942]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/why-choose-us"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#0f2942] hover:bg-slate-50 transition-colors"
            >
              <span>See All Reasons Parents Trust Us</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Student / Parent Testimonials */}
      <section className="border-y border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800 ring-1 ring-emerald-200">
              Parent &amp; Student Voices
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl">
              Testimonials from Our Guntur Community
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.author}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#fbf9f5] p-6"
              >
                <div>
                  <div className="text-2xl font-serif font-bold text-amber-500">
                    “
                  </div>
                  <p className="mt-1 font-serif text-base leading-relaxed text-slate-700">
                    {t.quote}
                  </p>
                </div>
                <footer className="mt-6 border-t border-slate-200 pt-4">
                  <div className="text-sm font-extrabold text-[#0f2942]">
                    {t.author}
                  </div>
                  <div className="text-xs font-medium text-slate-500">
                    {t.role}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact Summary + Enquiry CTA */}
      <EnquiryBanner />

      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <PhoneIcon className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Call for Admissions
                </div>
                <a
                  href={SITE_INFO.phoneHref}
                  className="mt-0.5 block text-base font-extrabold text-[#0f2942] hover:text-amber-600"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Instant WhatsApp Help
                </div>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 block text-base font-extrabold text-emerald-700 hover:underline"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0f2942]">
                <MapPinIcon className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Home Tuition Area
                </div>
                <Link
                  href="/contact"
                  className="mt-0.5 block text-base font-extrabold text-[#0f2942] hover:text-amber-600"
                >
                  Across {SITE_INFO.locationShort} (Book Tutor)
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
