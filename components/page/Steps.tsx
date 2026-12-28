/** Numbered steps in a row. */
export default function Steps({ steps }: { steps: { title: string; desc: string }[] }) {
  return (
    <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {steps.map((s, i) => (
        <li key={s.title}>
          <span className="grid place-items-center w-10 h-10 rounded-full bg-ink text-page font-semibold">{i + 1}</span>
          <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
          <p className="mt-2 text-muted">{s.desc}</p>
        </li>
      ))}
    </ol>
  );
}
