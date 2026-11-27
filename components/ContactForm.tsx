"use client";

import { FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import { COURSE_CATEGORIES, getWhatsAppLink } from "@/data/siteData";
import {
  CheckCircleIcon,
  GraduationCapIcon,
  UsersIcon,
  WhatsAppIcon,
} from "./Icons";

const ALL_COURSE_NAMES = COURSE_CATEGORIES.flatMap((cat) =>
  cat.courses.map((c) => c.name)
);

const TUTOR_LEVEL_OPTIONS = [
  "Early Education (LKG & UKG)",
  "Primary (Classes 1–5)",
  "Middle & High School (Classes 6–10)",
  "Intermediate (1st & 2nd Year)",
  "Degree & Graduation",
  "Competitive Exams (IIT-JEE / IIIT / EAPCET)",
];

type EnquiryMode = "student" | "tutor";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialCourse = searchParams.get("course") || "";
  const initialMode = searchParams.get("type") === "tutor" ? "tutor" : "student";

  const [mode, setMode] = useState<EnquiryMode>(initialMode);

  // Student / Parent state
  const [studentName, setStudentName] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [course, setCourse] = useState(
    ALL_COURSE_NAMES.includes(initialCourse) ? initialCourse : ""
  );
  const [medium, setMedium] = useState<"English" | "Telugu">("English");
  const [message, setMessage] = useState("");

  // Tutor hiring state
  const [tutorName, setTutorName] = useState("");
  const [tutorPhone, setTutorPhone] = useState("");
  const [qualification, setQualification] = useState("");
  const [experience, setExperience] = useState("1–3 Years");
  const [tutorLevel, setTutorLevel] = useState("");
  const [tutorMedium, setTutorMedium] = useState<
    "English" | "Telugu" | "Both"
  >("Both");
  const [tutorNotes, setTutorNotes] = useState("");

  const [submitted, setSubmitted] = useState(false);

  const handleModeChange = (nextMode: EnquiryMode) => {
    setMode(nextMode);
    setSubmitted(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const studentWhatsAppText = `Hello Aakash Bright Kids, my name is ${studentName || "a parent/student"
    }. I would like to enquire about 1-on-1 home tuition for ${course || "admissions"
    } (${medium} Medium). Contact: ${parentPhone || "Not specified"}. ${message ? `Notes: ${message}` : ""
    }`;

  const tutorWhatsAppText = `Hello Aakash Bright Kids, I am ${tutorName || "a tutor"
    } applying to join as a Home Tutor. Qualification: ${qualification || "Not specified"
    }, Experience: ${experience}, Levels: ${tutorLevel || "All Levels"
    }, Medium: ${tutorMedium === "Both" ? "Telugu & English" : `${tutorMedium} Medium`
    }. Contact: ${tutorPhone || "Not specified"}. ${tutorNotes ? `Subjects/Area: ${tutorNotes}` : ""
    }`;

  const activeWhatsAppText =
    mode === "student" ? studentWhatsAppText : tutorWhatsAppText;

  return (
    <div className="space-y-6">
      {/* Toggle Switch: Student/Parent vs Tutor */}
      <div
        className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5 ring-1 ring-slate-200"
        role="tablist"
        aria-label="Enquiry Type"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "student"}
          onClick={() => handleModeChange("student")}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition-all sm:text-sm ${mode === "student"
            ? "bg-[#0f2942] text-white shadow-sm"
            : "text-slate-700 hover:bg-white/70"
            }`}
        >
          <GraduationCapIcon className="h-4 w-4 shrink-0 text-amber-400" />
          <span>Student / Parent</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "tutor"}
          onClick={() => handleModeChange("tutor")}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition-all sm:text-sm ${mode === "tutor"
            ? "bg-amber-500 text-[#0f2942] shadow-sm"
            : "text-slate-700 hover:bg-white/70"
            }`}
        >
          <UsersIcon className="h-4 w-4 shrink-0" />
          <span>Tutor (Join with Us)</span>
        </button>
      </div>

      {submitted ? (
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white">
            <CheckCircleIcon className="h-8 w-8" />
          </div>
          <h3 className="mt-4 text-2xl font-extrabold text-[#0f2942]">
            {mode === "student"
              ? "Thank You for Your Enquiry!"
              : "Tutor Application Received!"}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {mode === "student" ? (
              <>
                We have recorded your home tuition enquiry for{" "}
                <strong>{course || "Admissions"}</strong> ({medium} Medium).
                For immediate tutor matching, send these details directly on
                WhatsApp or call <strong>+91 77949 14477</strong>.
              </>
            ) : (
              <>
                Thank you, <strong>{tutorName || "Applicant"}</strong>. Your
                home tutor profile for{" "}
                <strong>{tutorLevel || "Home Tuition"}</strong> has been noted.
                Send your details on WhatsApp or call{" "}
                <strong>+91 77949 14477</strong> to complete your verification
                and onboarding.
              </>
            )}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={getWhatsAppLink(activeWhatsAppText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Send on WhatsApp Now</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#0f2942] hover:bg-slate-50"
            >
              {mode === "student"
                ? "Submit Another Enquiry"
                : "Edit Tutor Application"}
            </button>
          </div>
        </div>
      ) : mode === "student" ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="studentName"
                className="block text-sm font-bold text-[#0f2942]"
              >
                Student / Parent Name <span className="text-rose-600">*</span>
              </label>
              <input
                id="studentName"
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g., Sai Charan / Ramesh Kumar"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0f2942] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
              />
            </div>

            <div>
              <label
                htmlFor="parentPhone"
                className="block text-sm font-bold text-[#0f2942]"
              >
                Phone / WhatsApp Number <span className="text-rose-600">*</span>
              </label>
              <input
                id="parentPhone"
                type="tel"
                required
                value={parentPhone}
                onChange={(e) => setParentPhone(e.target.value)}
                placeholder="e.g., +91 98765 43210"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0f2942] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="courseSelect"
                className="block text-sm font-bold text-[#0f2942]"
              >
                Course / Program <span className="text-rose-600">*</span>
              </label>
              <select
                id="courseSelect"
                required
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0f2942] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
              >
                <option value="">Select a course or class...</option>
                {COURSE_CATEGORIES.map((category) => (
                  <optgroup key={category.id} label={category.title}>
                    {category.courses.map((item) => (
                      <option key={item.id} value={item.name}>
                        {item.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-sm font-bold text-[#0f2942]">
                Preferred Medium
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                {(["English", "Telugu"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setMedium(option)}
                    className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors ${medium === option
                      ? "border-[#0f2942] bg-[#0f2942] text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                  >
                    {option} Medium
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="enquiryMessage"
              className="block text-sm font-bold text-[#0f2942]"
            >
              Message or Questions
            </label>
            <textarea
              id="enquiryMessage"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us your area in Guntur, the student's class, subjects needed, and preferred home visit timing..."
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0f2942] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center rounded-xl bg-amber-500 px-6 py-3 text-sm font-extrabold text-[#0f2942] shadow-sm hover:bg-amber-400 transition-colors sm:flex-none"
            >
              Submit Enquiry
            </button>
            <a
              href={getWhatsAppLink(studentWhatsAppText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Enquire via WhatsApp</span>
            </a>
          </div>
        </form>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs font-medium text-amber-950">
            Qualified home tutors in Guntur (LKG to Graduation, IIT-JEE / IIIT)
            can apply below to join Aakash Bright Kids Home Tuitions.
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="tutorName"
                className="block text-sm font-bold text-[#0f2942]"
              >
                Tutor Full Name <span className="text-rose-600">*</span>
              </label>
              <input
                id="tutorName"
                type="text"
                required
                value={tutorName}
                onChange={(e) => setTutorName(e.target.value)}
                placeholder="e.g., Lakshmi Narayana / Swapna M."
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0f2942] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
              />
            </div>

            <div>
              <label
                htmlFor="tutorPhone"
                className="block text-sm font-bold text-[#0f2942]"
              >
                Phone / WhatsApp Number <span className="text-rose-600">*</span>
              </label>
              <input
                id="tutorPhone"
                type="tel"
                required
                value={tutorPhone}
                onChange={(e) => setTutorPhone(e.target.value)}
                placeholder="e.g., +91 98765 43210"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0f2942] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="tutorQualification"
                className="block text-sm font-bold text-[#0f2942]"
              >
                Highest Qualification <span className="text-rose-600">*</span>
              </label>
              <input
                id="tutorQualification"
                type="text"
                required
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                placeholder="e.g., M.Sc. Maths, B.Tech, B.Ed, M.Com"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0f2942] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
              />
            </div>

            <div>
              <label
                htmlFor="tutorExperience"
                className="block text-sm font-bold text-[#0f2942]"
              >
                Teaching Experience
              </label>
              <select
                id="tutorExperience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0f2942] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
              >
                <option value="Fresher">Fresher</option>
                <option value="1–3 Years">1–3 Years</option>
                <option value="3–5 Years">3–5 Years</option>
                <option value="5+ Years">5+ Years</option>
              </select>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="tutorLevel"
                className="block text-sm font-bold text-[#0f2942]"
              >
                Classes / Level to Teach <span className="text-rose-600">*</span>
              </label>
              <select
                id="tutorLevel"
                required
                value={tutorLevel}
                onChange={(e) => setTutorLevel(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0f2942] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
              >
                <option value="">Select preferred level...</option>
                {TUTOR_LEVEL_OPTIONS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-sm font-bold text-[#0f2942]">
                Teaching Mediums
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {(["English", "Telugu", "Both"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTutorMedium(option)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors sm:text-sm ${tutorMedium === option
                      ? "border-[#0f2942] bg-[#0f2942] text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="tutorNotes"
              className="block text-sm font-bold text-[#0f2942]"
            >
              Subjects, Guntur Areas &amp; Availability
            </label>
            <textarea
              id="tutorNotes"
              rows={4}
              value={tutorNotes}
              onChange={(e) => setTutorNotes(e.target.value)}
              placeholder="List the subjects you teach, localities you can cover in Guntur, and available morning/evening timings..."
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0f2942] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center rounded-xl bg-amber-500 px-6 py-3 text-sm font-extrabold text-[#0f2942] shadow-sm hover:bg-amber-400 transition-colors sm:flex-none"
            >
              Apply as Home Tutor
            </button>
            <a
              href={getWhatsAppLink(tutorWhatsAppText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Apply via WhatsApp</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
