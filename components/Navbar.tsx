"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Instagram, Facebook, Phone, MessageCircle } from "lucide-react";

const marketplaceItems = [
  { label: "Amazon Global", href: "/services/amazon-global" },
  { label: "Amazon India", href: "/services/amazon-india" },
  { label: "Ebay Global", href: "/services/ebay-global" },
  { label: "Etsy Global", href: "/services/etsy-global" },
  { label: "Flipkart", href: "/services/flipkart" },
  { label: "Jio Mart", href: "/services/jio-mart" },
  { label: "Myntra", href: "/services/myntra" },
  { label: "Meesho", href: "/services/meesho" },
  { label: "Nykaa", href: "/services/nykaa" },
];

const quickCommerceItems = [
  { label: "Swiggy", href: "/services/swiggy" },
  { label: "Blinkit", href: "/services/blinkit" },
  { label: "Big Basket", href: "/services/bigbasket" },
  { label: "Zepto", href: "/services/zepto" },
];

const navLinks = [
  { label: "Sell on Market Place", dropdown: marketplaceItems },
  { label: "Quick Commerce", dropdown: quickCommerceItems },
  { label: "Pricing", href: "/pricing" },
  { label: "Free Score", href: "/health-score" },
  { label: "Contact", href: "/contact-us" },
  { label: "About", href: "/about" },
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

  const textColor = scrolled ? "text-gray-800" : "text-white";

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
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center">
          <Image
            src={scrolled ? "/images/logo-light-bg.svg" : "/images/logo-dark-bg.svg"}
            alt="My Digital Setups"
            width={160}
            height={40}
            className="h-10 w-auto object-contain"
            priority
          />
        </Link>

        <div className="hidden lg:flex items-center gap-4 xl:gap-8 whitespace-nowrap">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => openMenu(link.label)}
                onMouseLeave={scheduleClose}
              >
                <button
                  className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                    openDropdown === link.label ? "text-brand-gold" : textColor
                  }`}
                >
                  {link.label}
                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-200 ${
                      openDropdown === link.label ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full pt-3 w-56"
                    >
                      <div className="bg-[#15171c] border border-white/10 rounded-xl shadow-2xl py-2 overflow-hidden">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            className="block px-5 py-2.5 text-sm text-gray-200 hover:text-brand-gold hover:bg-white/5 transition-colors"
                            onClick={() => setOpenDropdown(null)}
                          >
                            {item.label}
                          </Link>
                        ))}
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
              className={`w-7 h-7 rounded-full flex items-center justify-center border border-transparent transition-all duration-300 hover:border-brand-gold hover:shadow-[0_0_8px_rgba(212,175,55,0.5)] ${
                scrolled ? "bg-gray-100 text-brand-dark hover:bg-gray-200" : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Instagram size={13} />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61592303164597"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={`w-7 h-7 rounded-full flex items-center justify-center border border-transparent transition-all duration-300 hover:border-brand-gold hover:shadow-[0_0_8px_rgba(212,175,55,0.5)] ${
                scrolled ? "bg-gray-100 text-brand-dark hover:bg-gray-200" : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Facebook size={13} />
            </a>

          </div>

          <a
            href="tel:+919828160900"
            className="inline-flex items-center gap-1.5 bg-brand-gold text-brand-dark px-3.5 py-1.5 rounded-full text-xs font-semibold border border-transparent hover:bg-brand-goldLight hover:border-brand-gold hover:shadow-[0_0_12px_rgba(212,175,55,0.6)] transition-all duration-300"
          >
            <Phone size={13} /> Call Now
          </a>

          <a
            href="https://wa.me/919828160900?text=Hi%20My%20Digital%20Setups!%20I'm%20interested%20in%20growing%20my%20business%20across%20marketplaces."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-green-500 text-white px-3.5 py-1.5 rounded-full text-xs font-semibold border border-transparent hover:bg-green-600 hover:border-brand-gold hover:shadow-[0_0_12px_rgba(212,175,55,0.6)] transition-all duration-300"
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
            className="lg:hidden bg-white overflow-hidden shadow-lg max-h-[80vh] overflow-y-auto"
          >
            <div className="flex flex-col px-6 pb-6 gap-1 pt-2">
              {navLinks.map((link, i) =>
                link.dropdown ? (
                  <motion.div
                    key={link.label}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-gray-100 py-2"
                  >
                    <button
                      className="flex items-center justify-between w-full text-gray-800 font-medium py-1.5"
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
                          {link.dropdown.map((item) => (
                            <Link
                              key={item.label}
                              href={item.href}
                              className="block text-sm text-gray-500 py-2"
                              onClick={() => {
                                setMobileOpen(false);
                                setMobileDropdown(null);
                              }}
                            >
                              {item.label}
                            </Link>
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
                    className="border-b border-gray-100 py-2"
                  >
                    <Link
                      href={link.href}
                      className="text-gray-800 font-medium"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                )
              )}
              <Link
                href="/contact-us"
                className="bg-brand-dark text-white px-5 py-2.5 rounded-full text-sm font-semibold text-center mt-3"
                onClick={() => setMobileOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
