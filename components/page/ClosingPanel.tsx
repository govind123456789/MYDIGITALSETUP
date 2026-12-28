import Link from "next/link";
import { h2, primary, secondary } from "./styles";

const defaultWhatsapp =
  "Hi My Digital Setups! I'm interested in growing my business across marketplaces.";

/** The dark panel that ends a page: one button for the next step, and WhatsApp. */
export default function ClosingPanel({
  title,
  text,
  button = "Talk to us",
  href = "/contact-us",
  message = defaultWhatsapp,
}: {
  title: string;
  text: string;
  button?: string;
  href?: string;
  message?: string;
}) {
  return (
    <section className="px-4 sm:px-6 py-6">
      <div className="max-w-6xl mx-auto rounded-3xl bg-night text-ink px-6 py-14 sm:p-14 md:p-20">
        <h2 className={`${h2} max-w-3xl`}>{title}</h2>
        <p className="mt-5 text-lg text-muted max-w-xl">{text}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href={href} className={primary}>
            {button}
          </Link>
          <a
            href={`https://wa.me/919828160900?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={secondary}
          >
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
