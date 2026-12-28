/** Colours for the drawn parcels. Once per page. */
export function ParcelDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <linearGradient id="p-left" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E3BE4C" />
          <stop offset="1" stopColor="#B98F22" />
        </linearGradient>
        <linearGradient id="p-right" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#A67E1B" />
          <stop offset="1" stopColor="#6E5110" />
        </linearGradient>
        <linearGradient id="p-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FBEFC0" />
          <stop offset="1" stopColor="#E6C558" />
        </linearGradient>
        <linearGradient id="p-trail" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FFF3C4" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#D4AF37" stopOpacity="0.6" />
          <stop offset="1" stopColor="#D4AF37" stopOpacity="0.12" />
        </linearGradient>
        <radialGradient id="p-glow">
          <stop offset="0" stopColor="#FFE9A3" stopOpacity="0.75" />
          <stop offset="0.35" stopColor="#D4AF37" stopOpacity="0.28" />
          <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="p-stand" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2A2B30" />
          <stop offset="0.45" stopColor="#1B1C20" />
          <stop offset="1" stopColor="#3A3221" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** A small closed parcel around 0,0, about 100 wide. */
export function SmallParcel() {
  return (
    <>
      <path d="M-46-24L0 0V54L-46 28z" fill="url(#p-left)" />
      <path d="M46-24L0 0V54L46 28z" fill="url(#p-right)" />
      <path d="M0-50L46-24L0 0L-46-24z" fill="url(#p-top)" />
      <path d="M-27-39.500L19-13.500V6L27 1.500V-18L-19-44z" fill="#FFF8DF" opacity="0.8" />
    </>
  );
}
