type Tone = { dark?: boolean; className?: string };

/** The My Digital Setups cart. `dark` is for dark backgrounds. */
export function BrandMark({ dark, className = "" }: Tone) {
  const line = dark ? "#E8F5EE" : "#0F2E4C";
  return (
    <svg viewBox="10 0 200 160" fill="none" className={className} aria-hidden="true">
      <g fill="#0F2E4C" stroke="#3ECF6B" strokeWidth="3">
        <circle cx="70" cy="140" r="16" />
        <circle cx="128" cy="140" r="16" />
      </g>
      <g fill="#3ECF6B">
        <circle cx="70" cy="140" r="6" />
        <circle cx="128" cy="140" r="6" />
        <circle cx="112" cy="44" r="6" />
      </g>
      <path d="M18 22h30c8 0 12 4 14 10l4 12" stroke={line} strokeWidth="7" strokeLinecap="round" />
      <path d="M40 55l16-14 14 2 2 14-16 14z" fill="#8FD97A" stroke="#0F2E4C" strokeWidth="2.5" />
      <circle cx="48" cy="55" r="2.5" fill="#0F2E4C" />
      <path d="M46 62h120l-14 68c-1 5-5 8-10 8H70c-5 0-9-3-10-8z" stroke="#3ECF6B" strokeWidth="5" strokeLinejoin="round" />
      <path
        d="M60 62l10 76M80 62l6 76M100 62l2 76M120 62l-2 76M140 62l-6 76M50 82h102M53 103h101M57 124h93"
        stroke="#3ECF6B"
        strokeWidth="2.5"
        opacity=".8"
      />
      <g strokeWidth="7" strokeLinecap="round">
        <path d="M78 42a34 34 0 0 1 68 0" stroke="#3ECF6B" />
        <path d="M88 42a24 24 0 0 1 48 0" stroke="#57E08A" />
        <path d="M98 42a14 14 0 0 1 28 0" stroke="#7FE8A3" />
      </g>
      <path
        d="M100 8l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1zM132 2l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1zM158 22l2.5 6 6 .7-4.3 4.3 1 6-5.2-2.6-5.2 2.6 1-6-4.3-4.3 6-.7z"
        fill="#F5B942"
      />
      <path d="M168 60l38 22-15 4 9 16-9 5-9-16-12 10z" fill="#0F2E4C" stroke="#E8F5EE" strokeWidth="1.5" />
    </svg>
  );
}

export default function BrandLogo({ dark, className = "" }: Tone) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap ${className}`}>
      <BrandMark dark={dark} className="h-11 w-auto" />
      <span className="leading-none">
        <span className={`block font-display text-[1.05rem] font-bold ${dark ? "text-white" : "text-brand-dark"}`}>
          My Digital Setups
        </span>
        <span className="block mt-1.5 text-[0.68rem] font-medium text-muted">Websites &amp; E-commerce Solutions</span>
      </span>
    </span>
  );
}

/** The sister company's logo, shown beside ours. `compact` leaves only the symbol on small screens. */
export function NablaXLogo({ dark, compact, className = "" }: Tone & { compact?: boolean }) {
  const gold = dark ? "#D4AF37" : "#A8841A";
  return (
    <a
      href="https://www.nablax.in/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Nabla-X, our sister company (opens in a new tab)"
      className={`inline-flex items-center gap-2 text-[1.05rem] whitespace-nowrap ${dark ? "text-white" : "text-brand-dark"} ${className}`}
    >
      <svg viewBox="0 0 32 24" className="h-[1.15rem] w-auto" fill="none" stroke={gold} aria-hidden="true">
        <path d="M2 3h16l-8 18z" strokeWidth="2.4" />
        <path d="M23 2l7 8M30 2l-7 8" strokeWidth="1.5" />
      </svg>
      <span className={compact ? "hidden sm:inline" : ""}>
        Nabla-<span className="font-semibold" style={{ color: dark ? gold : "#80640F" }}>X</span>
      </span>
    </a>
  );
}
