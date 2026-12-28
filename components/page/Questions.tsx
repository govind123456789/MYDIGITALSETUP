import FaqList from "@/components/FaqList";
import { h2Small, section } from "./styles";

/** Common questions, with the heading on the left on wide screens. */
export default function Questions({
  title = "Common questions",
  faqs,
  children,
}: {
  title?: string;
  faqs: { q: string; a: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className={section}>
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-14">
        <h2 className={h2Small}>{title}</h2>
        <div>
          <FaqList faqs={faqs} />
          {children}
        </div>
      </div>
    </section>
  );
}
