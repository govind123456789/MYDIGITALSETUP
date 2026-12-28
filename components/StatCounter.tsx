interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
}

export default function StatCounter({ value, suffix = "", label }: StatCounterProps) {
  return (
    <div className="text-center">
      <p className="font-display text-4xl md:text-5xl font-semibold text-ink">
        {value}
        {suffix}
      </p>
      <p className="text-muted mt-2">{label}</p>
    </div>
  );
}
