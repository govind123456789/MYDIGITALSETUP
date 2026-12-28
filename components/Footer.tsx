import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-brand-darker border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <Image
            src="/images/logo-dark-bg.svg"
            alt="My Digital Setups"
            width={160}
            height={40}
            className="h-10 w-auto object-contain mb-3"
          />
          <p className="text-sm text-gray-400 mb-1">📍 Shyam Plaza, Baghpat Road, Meerut, U.P. – 250002</p>
          <p className="text-sm text-gray-400 mb-1">📞 +91-7078588977</p>
          <p className="text-sm text-gray-400 mb-1">📍 Falna (Pali), Rajasthan – 306116</p>
          <p className="text-sm text-gray-400 mb-1">📞 +91-9828160900</p>
          <p className="text-sm text-gray-400">✉️ mydigitalsetups@gmail.com</p>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-white">Sell on Marketplace</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/services/amazon-india">Amazon India</Link></li>
            <li><Link href="/services/flipkart">Flipkart</Link></li>
            <li><Link href="/services/meesho">Meesho</Link></li>
            <li><Link href="/services/myntra">Myntra</Link></li>
            <li><Link href="/services/nykaa">Nykaa</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-white">Quick Commerce</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/services/blinkit">Blinkit</Link></li>
            <li><Link href="/services/zepto">Zepto</Link></li>
            <li><Link href="/services/swiggy">Swiggy Instamart</Link></li>
            <li><Link href="/services/bigbasket">Big Basket</Link></li>
          </ul>
          <h4 className="font-semibold mt-6 mb-3 text-white">More for Sellers</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/services/compliance">FSSAI, BIS, EPR &amp; Labels</Link></li>
            <li><Link href="/health-score">Free Seller Health Score</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-white">Legal</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/terms-condition">Terms &amp; Conditions</Link></li>
            <li><Link href="/refund-and-return-policy">Refund &amp; Return Policy</Link></li>
            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 py-6 border-t border-white/5">
        © {new Date().getFullYear()} My Digital Setups. All Rights Reserved.
      </div>
    </footer>
  );
}