import type { Metadata } from "next";
import { Suspense } from "react";
import { SITE_INFO, getWhatsAppLink } from "@/data/siteData";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import {
  ArrowRightIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Book 1-on-1 home tuitions with Aakash Bright Kids in Guntur. Call +91 77949 14477, enquire on WhatsApp, submit the contact form, or view our Guntur service area on Google Maps.",
};

export default function ContactPage() {
  return (
    <div>
      <PageHero
        badge="Contact Us"
        breadcrumb="Contact Us"
        title="Book a Home Tutor in Guntur With Aakash Bright Kids"
        description="Call us, send a quick WhatsApp enquiry, or fill out the contact form below to arrange 1-on-1 home tuition timings and tutor matching."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Direct Contact Cards */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <h2 className="text-2xl font-extrabold text-[#0f2942]">
                  Direct Contact Details
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Reach our Guntur home tuition coordinator directly for LKG to
                  Graduation &amp; Competitive Exam tutor availability.
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 ring-1 ring-amber-200">
                      <PhoneIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Phone Number
                      </div>
                      <a
                        href={SITE_INFO.phoneHref}
                        className="mt-0.5 block text-lg font-extrabold text-[#0f2942] hover:text-amber-600"
                      >
                        {SITE_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
                      <WhatsAppIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        WhatsApp Enquiry
                      </div>
                      <a
                        href={getWhatsAppLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0f2942] ring-1 ring-slate-200">
                      <MapPinIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Location
                      </div>
                      <p className="mt-0.5 text-base font-bold text-[#0f2942]">
                        {SITE_INFO.locationShort}
                      </p>
                      <p className="text-xs text-slate-600">
                        {SITE_INFO.addressLine}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0f2942]">
                      <ClockIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Home Visit Timings
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-slate-700">
                        {SITE_INFO.timings}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
                <h2 className="text-2xl font-extrabold text-[#0f2942]">
                  Enquiry &amp; Tutor Application
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Switch between <strong>Student / Parent</strong> to book a
                  home tutor or <strong>Tutor (Join with Us)</strong> to apply to
                  teach with us in Guntur.
                </p>

                <div className="mt-6">
                  <Suspense
                    fallback={
                      <div className="py-10 text-sm text-slate-500">
                        Loading enquiry form...
                      </div>
                    }
                  >
                    <ContactForm />
                  </Suspense>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps Integration */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-6 py-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <MapPinIcon className="h-5 w-5 text-amber-600" />
                <div>
                  <h2 className="text-base font-extrabold text-[#0f2942]">
                    Home Tuition Coverage in {SITE_INFO.locationShort}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Google Maps view of our Guntur home tuition service area
                  </p>
                </div>
              </div>
              <a
                href={SITE_INFO.mapsExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f2942] px-4 py-2 text-xs font-bold text-white hover:bg-[#193e63] transition-colors"
              >
                <span>Open in Google Maps</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="h-[360px] w-full bg-slate-100">
              <iframe
                title="Aakash Bright Kids Guntur Location Map"
                src={SITE_INFO.mapsEmbedUrl}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

