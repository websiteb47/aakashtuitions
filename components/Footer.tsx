import Link from "next/link";
import { NAV_LINKS, SITE_INFO, getWhatsAppLink } from "@/data/siteData";
import { Logo } from "./Logo";
import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-[#0b1f33] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-4">
            <Logo inverted />
            <p className="text-sm leading-relaxed text-slate-300">
              Trusted tuition &amp; competitive coaching in Guntur offering
              concept-based learning, personal attention, and regular progress
              tracking from LKG to Graduation.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-amber-300">
              <span>Mediums: Telugu &amp; English</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-amber-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Programs Offered
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/courses#early-education" className="hover:text-amber-300 transition-colors">
                  Early Education (LKG &amp; UKG)
                </Link>
              </li>
              <li>
                <Link href="/courses#school-education" className="hover:text-amber-300 transition-colors">
                  School Education (Classes 1–10)
                </Link>
              </li>
              <li>
                <Link href="/courses#intermediate" className="hover:text-amber-300 transition-colors">
                  Intermediate (1st &amp; 2nd Year)
                </Link>
              </li>
              <li>
                <Link href="/courses#degree-graduation" className="hover:text-amber-300 transition-colors">
                  Degree &amp; Graduation Support
                </Link>
              </li>
              <li>
                <Link href="/courses#competitive-exams" className="hover:text-amber-300 transition-colors">
                  IIT-JEE, IIIT &amp; Competitive Exams
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{SITE_INFO.locationShort}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="h-4 w-4 shrink-0 text-amber-400" />
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-semibold text-white hover:text-amber-300 transition-colors"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span className="text-xs leading-relaxed text-slate-300">
                  {SITE_INFO.timings}
                </span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-500 transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-lg border border-white/20 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Locate on Map
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 Aakash Bright Kids, Guntur. All rights reserved.</p>
          <p>Learning from LKG to Graduation &amp; Competitive Exams</p>
        </div>
      </div>
    </footer>
  );
}

