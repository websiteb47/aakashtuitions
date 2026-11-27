import Link from "next/link";

export function Logo({
  inverted = false,
  compact = false,
}: {
  inverted?: boolean;
  compact?: boolean;
}) {
  return (
    <Link href="/" className="inline-flex items-center gap-3 group focus:outline-none">
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0f2942] to-[#1d4b75] shadow-md ring-1 ring-amber-400/40 transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 40 40"
          className="h-8 w-8"
          fill="none"
          aria-hidden="true"
        >
          {/* Rising Star / Bright Sunburst */}
          <path
            d="M20 4L21.9 9.2L27.2 8.2L23.9 12.6L28 16L22.6 15.8L20 20.5L17.4 15.8L12 16L16.1 12.6L12.8 8.2L18.1 9.2L20 4Z"
            fill="#fbbf24"
          />
          {/* Open Book */}
          <path
            d="M8 22.5C11.8 21.3 15.8 22 20 24.5C24.2 22 28.2 21.3 32 22.5V32.5C28.2 31.3 24.2 32 20 34.2C15.8 32 11.8 31.3 8 32.5V22.5Z"
            fill="#ffffff"
            fillOpacity="0.95"
          />
          <path
            d="M20 24.5V34.2"
            stroke="#0f2942"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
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
            LKG to Graduation • Guntur
          </span>
        )}
      </span>
    </Link>
  );
}

