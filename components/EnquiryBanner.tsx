import Link from "next/link";
import { SITE_INFO, getWhatsAppLink } from "@/data/siteData";
import { ArrowRightIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export function EnquiryBanner({
  title = "Book a Dedicated Home Tutor in Guntur",
  subtitle = "Speak with our coordinator to arrange personalized 1-on-1 home tuition in Telugu or English medium right at your doorstep.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0f2942] via-[#173c61] to-[#0f2942] px-6 py-10 text-white shadow-xl sm:px-12 sm:py-12">
          <div
            className="pointer-events-none absolute right-0 top-0 h-56 w-56 rounded-full bg-amber-400/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                Quick Enquiry • {SITE_INFO.locationShort}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                {title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
                {subtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-[#0f2942] shadow-md hover:bg-amber-400 transition-colors"
              >
                <span>Enquire / Contact Us</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-emerald-500 transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp Now</span>
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-bold text-white hover:bg-white/15 transition-colors"
              >
                <PhoneIcon className="h-4 w-4 text-amber-300" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

