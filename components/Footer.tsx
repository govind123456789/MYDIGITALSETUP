import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";
import BrandLogo, { NablaXLogo } from "@/components/BrandLogo";
import { platformGroups } from "@/lib/platforms";
import { serviceGroups } from "@/lib/services";

const columns = [
  ...serviceGroups.map((g) => ({ title: g.title, links: g.services.map((s) => ({ name: s.name, href: s.href })) })),
  { title: "Where to sell", links: platformGroups.flatMap((g) => g.items) },
  {
    title: "Company",
    links: [
      { name: "About us", href: "/about" },
      { name: "Pricing", href: "/pricing" },
      { name: "Free Seller Health Score", href: "/health-score" },
      { name: "Contact", href: "/contact-us" },
      { name: "Terms & Conditions", href: "/terms-condition" },
      { name: "Refund & Return Policy", href: "/refund-and-return-policy" },
      { name: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
];

const social = [
  { name: "Instagram", href: "https://www.instagram.com/mydigital_setups", Icon: Instagram },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61592303164597", Icon: Facebook },
];

export default function Footer() {
  return (
    <footer className="bg-brand-darker text-ink">
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-10">
        <div className="flex flex-col lg:flex-row lg:justify-between gap-8 pb-10 border-b border-line">
          <div>
            <div className="flex items-center gap-3 sm:gap-4">
              <BrandLogo dark />
              <span className="h-8 w-px bg-line" aria-hidden="true" />
              <NablaXLogo dark compact />
            </div>
            <div className="mt-6 flex gap-3">
              {social.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="grid place-items-center w-11 h-11 rounded-lg border border-line text-white hover:bg-white/10 transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          <address className="not-italic text-sm text-muted grid sm:grid-cols-3 gap-6">
            <p>
              Shyam Plaza, Baghpat Road
              <br />
              Meerut, U.P. 250002
              <br />
              <a href="tel:+917078588977" className="text-white hover:underline">+91 70785 88977</a>
            </p>
            <p>
              Falna (Pali)
              <br />
              Rajasthan 306116
              <br />
              <a href="tel:+919828160900" className="text-white hover:underline">+91 98281 60900</a>
            </p>
            <p>
              <a href="mailto:mydigitalsetups@gmail.com" className="text-white hover:underline">mydigitalsetups@gmail.com</a>
            </p>
          </address>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-10 py-10">
          {columns.map((c) => (
            <div key={c.title}>
              <h2 className="font-display font-semibold mb-3">{c.title}</h2>
              <ul className="space-y-2 text-sm text-muted">
                {c.links.map((l) => (
                  <li key={l.name}>
                    <Link href={l.href} className="hover:text-white hover:underline">{l.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-sm text-muted border-t border-line pt-6">
          © {new Date().getFullYear()} My Digital Setups. All rights reserved. Sister company of{" "}
          <a href="https://www.nablax.in/" className="text-accent hover:underline">Nabla-X</a>.
        </p>
      </div>
    </footer>
  );
}
