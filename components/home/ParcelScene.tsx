import { SmallParcel } from "./Parcel";
import css from "./ParcelHero.module.css";

// Where each small parcel ends up: x, y, size, tilt.
const fan = [
  [350, 212, 0.62, -16],
  [486, 306, 0.5, -10],
  [566, 158, 0.8, -8],
  [690, 262, 0.6, 5],
  [790, 142, 0.92, 6],
  [912, 268, 0.66, 12],
  [1040, 170, 0.86, 14],
  [1212, 262, 0.72, 20],
];

/** The opening, drawn: a parcel flies in, lands on a stand and opens into a fan of smaller ones. */
export default function ParcelScene() {
  return (
    <svg viewBox="0 60 1440 780" preserveAspectRatio="xMidYMid slice" className={css.scene} aria-hidden="true">
      <circle cx="730" cy="430" r="430" fill="url(#p-glow)" className={css.glow} />

      <path d="M500 742V900H960V742z" fill="url(#p-stand)" />
      <ellipse cx="730" cy="742" rx="230" ry="46" fill="#33343A" />
      <ellipse cx="730" cy="742" rx="230" ry="46" fill="none" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="1.500" />
      <ellipse cx="730" cy="746" rx="150" ry="24" fill="#08090B" opacity="0.7" className={css.shadow} />

      <g className={css.parcel}>
        <g transform="translate(730 752) scale(1.120)">
          {/* back flaps and the inside */}
          <g className={css.flaps}>
            <path d="M-120-150L0-210L-46-268L-172-204z" fill="#8F6C17" />
            <path d="M120-150L0-210L46-268L172-204z" fill="#B78E25" />
          </g>
          <path d="M0-210L120-150L0-90L-120-150z" fill="#4A370B" />
          <path d="M0-196L96-148L0-100L-96-148z" fill="#FFE9A3" opacity="0.85" className={css.glow} />
        </g>
        {fan.map(([x, y], i) => (
          <path
            key={x}
            d={`M730 584C730 ${470 - i * 4} ${x} ${y + 190} ${x} ${y + 20}`}
            fill="none"
            stroke="url(#p-trail)"
            strokeWidth={i % 2 ? 2 : 3.500}
            pathLength={1}
            className={css.trail}
            style={{ animationDelay: `${1.25 + i * 0.05}s` }}
          />
        ))}
        <g transform="translate(730 752) scale(1.120)">
          <path d="M-120-150L0-90V0L-120-60z" fill="url(#p-left)" />
          <path d="M120-150L0-90V0L120-60z" fill="url(#p-right)" />
          <path d="M-72-126L-48-114V-24L-72-36z" fill="#FFF8DF" opacity="0.55" />
          <path d="M-120-150L0-90L120-150" fill="none" stroke="#FFF3C4" strokeWidth="2" />
          <g className={css.flaps}>
            <path d="M-120-150L0-90L-50-52L-168-114z" fill="#F0D372" />
            <path d="M120-150L0-90L50-52L168-114z" fill="#C79C2C" />
          </g>
          <g className={css.lid}>
            <path d="M0-210L120-150L0-90L-120-150z" fill="url(#p-top)" />
            <path d="M-72-174L48-114L72-126L-48-186z" fill="#FFF8DF" />
          </g>
        </g>
      </g>

      {fan.map(([x, y, size, tilt], i) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${tilt}) scale(${size})`}>
          <g
            className={css.small}
            style={{ "--x": `${(730 - x) / size}px`, "--y": `${(560 - y) / size}px`, animationDelay: `${1.25 + i * 0.05}s` } as React.CSSProperties}
          >
            <g className={css.float} style={{ animationDelay: `${-i * 0.9}s` }}>
              <SmallParcel />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
