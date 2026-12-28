import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Props = {
  title: string;
  intro?: React.ReactNode;
  /** The pages above this one. Shows the trail, ending in `here`. */
  trail?: { name: string; href: string }[];
  here?: string;
  /** Buttons. */
  children?: React.ReactNode;
  /** Goes to the right of the title on wide screens. */
  aside?: React.ReactNode;
  className?: string;
};

/** The gold banner at the top of every page except the homepage. */
export default function PageHero({ title, intro, trail, here, children, aside, className = "" }: Props) {
  return (
    <section className={`hero-gradient text-ink px-4 sm:px-6 pt-32 sm:pt-36 pb-20 md:pb-24 ${className}`}>
      <div className="max-w-6xl mx-auto">
        {trail && (
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted mb-10">
            {[{ name: "Home", href: "/" }, ...trail].map((t) => (
              <span key={t.href} className="flex items-center gap-2">
                <Link href={t.href} className="hover:text-ink">{t.name}</Link>
                <ChevronRight size={14} />
              </span>
            ))}
            <span className="text-ink" aria-current="page">{here}</span>
          </nav>
        )}
        <div className={aside ? "grid lg:grid-cols-[6fr_5fr] gap-12 lg:gap-16 items-center" : ""}>
          <div className="min-w-0">
            <h1
              className={`font-display text-[2.6rem] sm:text-6xl font-semibold leading-[1.02] ${
                aside ? "lg:text-[3.6rem]" : "lg:text-7xl max-w-4xl"
              }`}
            >
              {title}
            </h1>
            {intro && <p className="mt-6 text-lg sm:text-xl text-muted max-w-xl">{intro}</p>}
            {children && <div className="mt-9 flex flex-wrap items-center gap-3">{children}</div>}
          </div>
          {aside && <div className="min-w-0">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
