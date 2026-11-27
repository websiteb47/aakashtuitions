import Link from "next/link";
import { CourseItem, getWhatsAppLink } from "@/data/siteData";
import { ArrowRightIcon, BookOpenIcon, CheckCircleIcon, WhatsAppIcon } from "./Icons";

export function CourseCard({ course }: { course: CourseItem }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          {course.highlight && (
            <span className="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
              {course.highlight}
            </span>
          )}
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200">
            Medium: {course.medium}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-extrabold text-[#0f2942]">
          {course.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {course.description}
        </p>

        <div className="mt-5 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-100">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0f2942]">
            <BookOpenIcon className="h-4 w-4 text-amber-600" />
            <span>Subjects Covered</span>
          </div>
          <ul className="mt-2.5 space-y-1.5">
            {course.subjects.map((subject) => (
              <li
                key={subject}
                className="flex items-start gap-2 text-sm text-slate-700"
              >
                <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{subject}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
        <Link
          href={`/contact?course=${encodeURIComponent(course.name)}`}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0f2942] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#193e63] transition-colors"
        >
          <span>Enquire Now</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
        <a
          href={getWhatsAppLink(
            `Hello Aakash Bright Kids, I would like details about the "${course.name}" program.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-bold text-emerald-800 hover:bg-emerald-100 transition-colors"
          aria-label={`WhatsApp enquiry for ${course.name}`}
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </article>
  );
}

