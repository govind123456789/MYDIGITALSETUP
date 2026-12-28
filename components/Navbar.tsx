"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { platformGroups } from "@/lib/platforms";
import { serviceGroups } from "@/lib/services";
import BrandLogo from "@/components/BrandLogo";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Instagram, Facebook, Phone, MessageCircle } from "lucide-react";

type Item = { label: string; href: string };
type NavLink = { label: string; href: string; groups?: { title: string; items: Item[] }[] };

const navLinks: NavLink[] = [
  {
    label: "Services",
    href: "/services",
    groups: serviceGroups.map((g) => ({ title: g.title, items: g.services.map((x) => ({ label: x.name, href: x.href })) })),
  },
  {
    label: "Marketplaces",
    href: "/services#marketplaces",
    groups: platformGroups.map((g) => ({ title: g.title, items: g.items.map((x) => ({ label: x.name, href: x.href })) })),
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Free Score", href: "/health-score" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact-us" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Flip to the "solid" navbar once the user scrolls past the hero
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const textColor = "text-white/85";

  function openMenu(label: string) {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  }

  function scheduleClose() {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 150);
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-night/95 backdrop-blur border-b border-white/10" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Main" className="relative max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" aria-label="My Digital Setups home" className="flex items-center">
          <BrandLogo />
        </Link>

        <div className="hidden lg:flex items-center gap-3.5 xl:gap-8 text-sm xl:text-base whitespace-nowrap">
          {navLinks.map((link) =>
            link.groups ? (
              <div
                key={link.label}
                onMouseEnter={() => openMenu(link.label)}
                onMouseLeave={scheduleClose}
                onKeyDown={(e) => e.key === "Escape" && setOpenDropdown(null)}
              >
                <button
                  aria-expanded={openDropdown === link.label}
                  onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                    openDropdown === link.label ? "text-brand-gold" : textColor
                  }`}
                >
                  {link.label}
                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-200 ${openDropdown === link.label ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute inset-x-6 top-full pt-1 whitespace-normal"
                    >
                      <div
                        className="bg-card text-ink border border-line rounded-xl shadow-2xl p-7 grid gap-8"
                        style={{ gridTemplateColumns: `repeat(${link.groups.length}, minmax(0, 1fr))` }}
                      >
                        {link.groups.map((g) => (
                          <div key={g.title}>
                            <p className="font-display font-bold mb-2">{g.title}</p>
                            <ul>
                              {g.items.map((item) => (
                                <li key={item.label}>
                                  <Link
                                    href={item.href}
                                    className="block py-1.5 text-sm text-muted hover:text-ink hover:underline decoration-brand-gold decoration-2 underline-offset-4"
                                    onClick={() => setOpenDropdown(null)}
                                  >
                                    {item.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <Link
                          href={link.href}
                          className="col-span-full border-t border-line pt-4 text-sm font-semibold text-accent hover:underline"
                          onClick={() => setOpenDropdown(null)}
                        >
                          See all {link.label.toLowerCase()} in detail
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium hover:opacity-70 transition-opacity ${textColor}`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        <div className="hidden lg:flex items-center gap-2.5">
          <div className="hidden xl:flex items-center gap-1.5 pr-3 border-r border-white/15">
            <a
              href="https://www.instagram.com/mydigital_setups?igsh=eTBoaXA5MWZrY2g1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={`w-7 h-7 rounded-full flex items-center justify-center border border-transparent transition-all duration-300 hover:border-brand-gold ${
                "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Instagram size={13} />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61592303164597"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={`w-7 h-7 rounded-full flex items-center justify-center border border-transparent transition-all duration-300 hover:border-brand-gold ${
                "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Facebook size={13} />
            </a>

          </div>

          <a
            href="tel:+919828160900"
            className="inline-flex items-center gap-1.5 bg-brand-gold text-brand-dark px-3.5 py-1.5 rounded-full text-xs font-semibold border border-transparent hover:bg-brand-goldLight hover:border-brand-gold transition-all duration-300"
          >
            <Phone size={13} /> Call Now
          </a>

          <a
            href="https://wa.me/919828160900?text=Hi%20My%20Digital%20Setups!%20I'm%20interested%20in%20growing%20my%20business%20across%20marketplaces."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-green-500 text-brand-dark px-3.5 py-1.5 rounded-full text-xs font-semibold border border-transparent hover:bg-green-400 hover:border-brand-gold transition-all duration-300"
          >
            <MessageCircle size={13} /> WhatsApp
          </a>
        </div>

        <button
          className={`lg:hidden ${textColor}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-night border-t border-white/10 overflow-hidden shadow-lg max-h-[80vh] overflow-y-auto"
          >
            <div className="flex flex-col px-6 pb-6 gap-1 pt-2">
              {navLinks.map((link, i) =>
                link.groups ? (
                  <motion.div
                    key={link.label}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-white/10 py-2"
                  >
                    <button
                      className="flex items-center justify-between w-full text-white font-medium py-1.5"
                      onClick={() =>
                        setMobileDropdown(mobileDropdown === link.label ? null : link.label)
                      }
                    >
                      {link.label}
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${
                          mobileDropdown === link.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {mobileDropdown === link.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-3"
                        >
                          {link.groups.map((g) => (
                            <div key={g.title} className="pt-3 pb-1">
                              <p className="text-sm font-semibold text-white">{g.title}</p>
                              {g.items.map((item) => (
                                <Link
                                  key={item.label}
                                  href={item.href}
                                  className="block text-sm text-muted py-2"
                                  onClick={() => {
                                    setMobileOpen(false);
                                    setMobileDropdown(null);
                                  }}
                                >
                                  {item.label}
                                </Link>
                              ))}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <motion.div
                    key={link.href}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-white/10 py-2"
                  >
                    <Link
                      href={link.href}
                      className="text-white font-medium"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                )
              )}
              <Link
                href="/services/account-audit"
                className="bg-brand-gold text-brand-dark px-3.5 xl:px-5 whitespace-nowrap py-2.5 rounded-full text-sm font-semibold text-center mt-3"
                onClick={() => setMobileOpen(false)}
              >
                Get a free audit
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
