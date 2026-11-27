"use client";

import { FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import { COURSE_CATEGORIES, getWhatsAppLink } from "@/data/siteData";
import { CheckCircleIcon, WhatsAppIcon } from "./Icons";

const ALL_COURSE_NAMES = COURSE_CATEGORIES.flatMap((cat) =>
  cat.courses.map((c) => c.name)
);

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialCourse = searchParams.get("course") || "";

  const [studentName, setStudentName] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [course, setCourse] = useState(
    ALL_COURSE_NAMES.includes(initialCourse) ? initialCourse : ""
  );
  const [medium, setMedium] = useState<"English" | "Telugu">("English");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappPrefilledText = `Hello Aakash Bright Kids, my name is ${studentName || "a parent/student"
    }. I would like to enquire about 1-on-1 home tuition for ${course || "admissions"} (${medium} Medium). Contact: ${parentPhone || "Not specified"
    }. ${message ? `Notes: ${message}` : ""}`;

  if (submitted) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white">
          <CheckCircleIcon className="h-8 w-8" />
        </div>
        <h3 className="mt-4 text-2xl font-extrabold text-[#0f2942]">
          Thank You for Your Enquiry!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          We have recorded your enquiry details for{" "}
          <strong>{course || "Admissions"}</strong> ({medium} Medium). For
          immediate assistance, send these details directly on WhatsApp or call{" "}
          <strong>+91 77949 14477</strong>.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={getWhatsAppLink(whatsappPrefilledText)}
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
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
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
          href={getWhatsAppLink(whatsappPrefilledText)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>Enquire via WhatsApp</span>
        </a>
      </div>
    </form>
  );
}

