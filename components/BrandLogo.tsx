// The mark is one gold line that is both a cart (handle and basket) and the Nabla-X ∇.
// The wheels and cursor keep the My Digital Setups green. The cursor sits where
// Nabla-X has its small x. Static copies for sharing are in public/images.
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 122 100" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 16H17L58 80L96 28H25" stroke="#D4AF37" strokeWidth="8" />
      <g fill="#3ECF6B">
        <circle cx="42" cy="91" r="6.5" />
        <circle cx="74" cy="91" r="6.5" />
        <path d="M100 2l19 8-8 3.4-3.4 8z" stroke="#3ECF6B" strokeWidth="2" />
      </g>
    </svg>
  );
}

export default function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap ${className}`}>
      <BrandMark className="h-8 w-auto" />
      <span className="text-lg lg:text-base xl:text-lg font-light tracking-tight text-zinc-50">
        My Digital <span className="font-medium text-brand-gold">Setups</span>
      </span>
    </span>
  );
}
