import { getWhatsAppLink } from "@/data/siteData";

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Aakash Bright Kids on WhatsApp"
      title="Chat on WhatsApp (+91 77949 14477)"
      className="group fixed bottom-5 right-5 z-40 flex h-20 w-20 items-center justify-center rounded-full focus:outline-none sm:bottom-6 sm:right-6"
    >
      {/* Outer soft green halo matching reference */}
      <span
        className="absolute inset-0 rounded-full bg-[#25D366]/12 transition-transform duration-300 group-hover:scale-110"
        aria-hidden="true"
      />
      <span
        className="absolute inset-1.5 animate-ping rounded-full bg-[#25D366]/15 [animation-duration:2.6s]"
        aria-hidden="true"
      />

      {/* Main circular WhatsApp button */}
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#19c959] text-white shadow-[0_8px_24px_rgba(25,201,89,0.42)] transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
        <svg
          viewBox="0 0 32 32"
          className="h-8 w-8"
          fill="none"
          aria-hidden="true"
        >
          {/* White speech-bubble outline */}
          <path
            d="M16 5.2C10.035 5.2 5.2 10.035 5.2 16c0 2.09.596 4.041 1.625 5.694L5.6 26.4l4.862-1.202A10.74 10.74 0 0 0 16 26.8c5.965 0 10.8-4.835 10.8-10.8S21.965 5.2 16 5.2Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* White phone handset */}
          <path
            d="M12.64 11.45c-.22-.49-.45-.5-.66-.51h-.56c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.06 3.3 5.08 4.49 2.51.99 3.02.79 3.57.74.54-.05 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35s-1.76-.87-2.03-.97c-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.65-1.61-.91-2.18Z"
            fill="currentColor"
          />
        </svg>
      </span>
    </a>
  );
}

