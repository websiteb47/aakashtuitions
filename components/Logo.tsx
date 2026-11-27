import Image from "next/image";
import Link from "next/link";

export function Logo({
  inverted = false,
  compact = false,
}: {
  inverted?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3 group focus:outline-none"
    >
      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-0.5 shadow-sm ring-1 ring-amber-300/80 transition-transform duration-200 group-hover:scale-105">
        <Image
          src="/images/aakash%20logo.jpg"
          alt="Aakash Bright Kids Home Tuitions Logo"
          width={48}
          height={48}
          priority
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`text-lg font-extrabold tracking-tight ${
            inverted ? "text-white" : "text-[#0f2942]"
          }`}
        >
          Aakash <span className="text-amber-500">Bright Kids</span>
        </span>
        {!compact && (
          <span
            className={`text-[11px] font-semibold tracking-wide uppercase ${
              inverted ? "text-slate-300" : "text-slate-500"
            }`}
          >
            LKG to Graduation • Home Tuitions
          </span>
        )}
      </span>
    </Link>
  );
}
