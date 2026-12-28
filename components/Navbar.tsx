"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import BrandLogo, { NablaXLogo } from "@/components/BrandLogo";
import { platformGroups } from "@/lib/platforms";
import { serviceGroups } from "@/lib/services";

type Item = { name: string; href: string };
type NavLink = { label: string; href: string; groups?: { title: string; items: Item[] }[] };

const navLinks: NavLink[] = [
  { label: "Services", href: "/services", groups: serviceGroups.map((g) => ({ title: g.title, items: g.services })) },
  { label: "Marketplaces", href: "/services#marketplaces", groups: platformGroups },
  { label: "Pricing", href: "/pricing" },
  { label: "Health Score", href: "/health-score" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact-us" },
];

const audit = { label: "Free account audit", href: "/services/account-audit" };

export default function Navbar() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // The page behind the phone menu should not scroll.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function show(label: string) {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(label);
  }
  function hideSoon() {
    closeTimer.current = setTimeout(() => setOpen(null), 150);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-[60] bg-white border-b border-line">
      <nav aria-label="Main" className="relative max-w-7xl mx-auto h-[4.5rem] flex items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <Link href="/" aria-label="My Digital Setups home">
            <BrandLogo />
          </Link>
          <span className="h-8 w-px bg-line" aria-hidden="true" />
          <NablaXLogo compact />
        </div>

        <div className="hidden min-[1120px]:flex items-center gap-4 xl:gap-7 text-sm font-medium whitespace-nowrap">
          {navLinks.map((link) =>
            link.groups ? (
              <div
                key={link.label}
                onMouseEnter={() => show(link.label)}
                onMouseLeave={hideSoon}
                onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
              >
                <button
                  aria-expanded={open === link.label}
                  onClick={() => setOpen(open === link.label ? null : link.label)}
                  className="flex items-center gap-1 py-3 hover:text-accent transition-colors"
                >
                  {link.label}
                  <ChevronDown size={15} className={`transition-transform ${open === link.label ? "rotate-180" : ""}`} />
                </button>
                {open === link.label && (
                  <div className="absolute inset-x-6 top-full whitespace-normal font-normal">
                    <div
                      className="bg-white border border-line border-t-0 rounded-b-xl shadow-2xl shadow-brand-darker/15 p-8 grid gap-8"
                      style={{ gridTemplateColumns: `repeat(${link.groups.length}, minmax(0, 1fr))` }}
                    >
                      {link.groups.map((g) => (
                        <div key={g.title}>
                          <p className="font-display font-semibold text-base mb-2">{g.title}</p>
                          <ul>
                            {g.items.map((item) => (
                              <li key={item.name}>
                                <Link
                                  href={item.href}
                                  className="block py-1.5 text-muted hover:text-accent"
                                  onClick={() => setOpen(null)}
                                >
                                  {item.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <Link
                        href={link.href}
                        className="col-span-full border-t border-line pt-5 font-semibold text-accent hover:underline"
                        onClick={() => setOpen(null)}
                      >
                        See all {link.label.toLowerCase()} in detail
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link key={link.href} href={link.href} className="py-3 hover:text-accent transition-colors">
                {link.label}
              </Link>
            )
          )}
          <Link
            href={audit.href}
            className="bg-brand-dark text-white px-4 xl:px-5 py-2.5 rounded-lg font-semibold hover:bg-brand-darker transition-colors"
          >
            {audit.label}
          </Link>
        </div>

        <button
          className="min-[1120px]:hidden grid place-items-center w-11 h-11 -mr-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="min-[1120px]:hidden h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain bg-white px-6 pb-10">
          <div className="divide-y divide-line">
            {navLinks.map((link) =>
              link.groups ? (
                <details key={link.label} className="group">
                  <summary className="flex items-center justify-between py-4 text-lg font-semibold cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    {link.label}
                    <ChevronDown size={20} className="transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="pb-5 space-y-5">
                    {link.groups.map((g) => (
                      <div key={g.title}>
                        <p className="font-semibold">{g.title}</p>
                        {g.items.map((item) => (
                          <Link key={item.name} href={item.href} className="block py-2.5 text-muted" onClick={() => setMobileOpen(false)}>
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </details>
              ) : (
                <Link key={link.href} href={link.href} className="block py-4 text-lg font-semibold" onClick={() => setMobileOpen(false)}>
                  {link.label}
                </Link>
              )
            )}
          </div>
          <Link
            href={audit.href}
            className="block mt-6 bg-brand-dark text-white py-4 rounded-lg font-semibold text-center"
            onClick={() => setMobileOpen(false)}
          >
            {audit.label}
          </Link>
          <a href="tel:+919828160900" className="block mt-3 border border-line py-4 rounded-lg font-semibold text-center">
            Call +91 98281 60900
          </a>
        </div>
      )}
    </header>
  );
}
