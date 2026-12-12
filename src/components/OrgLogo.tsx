interface OrgLogoProps {
  company: string;
  size?: "sm" | "md";
}

export function OrgLogo({ company, size = "md" }: OrgLogoProps) {
  const boxClass =
    size === "sm"
      ? "w-9 h-9 rounded-xl"
      : "w-11 h-11 rounded-2xl";

  const name = company.toLowerCase();

  // Google
  if (name.includes("google")) {
    return (
      <div
        className={`${boxClass} shrink-0 flex items-center justify-center bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-white/12 shadow-sm`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
          />
        </svg>
      </div>
    );
  }

  // University of Illinois at Urbana-Champaign (UIUC Block I)
  if (name.includes("illinois") || name.includes("uiuc")) {
    return (
      <div
        className={`${boxClass} shrink-0 flex items-center justify-center bg-[#13294B] border border-[#13294B] dark:border-white/15 shadow-sm`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <path
            fill="#FF5F05"
            d="M5 3h14v4h-4.5v10H19v4H5v-4h4.5V7H5V3z"
          />
        </svg>
      </div>
    );
  }

  // Sandia National Laboratories
  if (name.includes("sandia")) {
    return (
      <div
        className={`${boxClass} shrink-0 flex items-center justify-center bg-[#00539B] border border-[#00539B] dark:border-white/15 shadow-sm`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(-35 12 12)"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(35 12 12)"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="12" r="2.2" fill="#FDB913" />
        </svg>
      </div>
    );
  }

  // CCC Intelligent Solutions
  if (name.includes("ccc")) {
    return (
      <div
        className={`${boxClass} shrink-0 flex items-center justify-center bg-[#0A2540] border border-[#0A2540] dark:border-white/15 shadow-sm`}
        aria-hidden="true"
      >
        <span className="font-display font-extrabold text-[11px] tracking-tight text-sky-400">
          CCC
        </span>
      </div>
    );
  }

  // Trustwave
  if (name.includes("trustwave")) {
    return (
      <div
        className={`${boxClass} shrink-0 flex items-center justify-center bg-[#0F172A] border border-zinc-800 dark:border-white/15 shadow-sm`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path
            d="M12 2.5L4.5 5.8v5.6c0 4.9 3.2 9.4 7.5 10.6 4.3-1.2 7.5-5.7 7.5-10.6V5.8L12 2.5z"
            fill="#0EA5E9"
            fillOpacity="0.2"
            stroke="#38BDF8"
            strokeWidth="1.7"
          />
          <path
            d="M8.5 12.2c1.2-1.4 2.3-1.4 3.5 0s2.3 1.4 3.5 0"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  // Pico
  if (name.includes("pico")) {
    return (
      <div
        className={`${boxClass} shrink-0 flex items-center justify-center bg-gradient-to-br from-indigo-600 to-blue-600 border border-indigo-500/40 shadow-sm`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path
            d="M7 18V6h5.5a4.2 4.2 0 0 1 0 8.4H7"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="17.5" cy="17.5" r="1.8" fill="#38BDF8" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${boxClass} shrink-0 flex items-center justify-center bg-zinc-100 dark:bg-white/10 text-zinc-700 dark:text-zinc-200 font-display font-bold text-sm`}
      aria-hidden="true"
    >
      {company.slice(0, 2).toUpperCase()}
    </div>
  );
}
