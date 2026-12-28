const fieldClass =
  "mt-1.5 w-full bg-card border border-ink/25 rounded-lg px-4 py-3 text-ink outline-none focus:border-ink focus:ring-1 focus:ring-ink";

type FieldProps<E> = {
  name: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<E>) => void;
  required?: boolean;
};

export function FormField({ label, type = "text", ...input }: FieldProps<HTMLInputElement> & { type?: string }) {
  return (
    <label className="block font-medium">
      {label}
      <input type={type} className={fieldClass} {...input} />
    </label>
  );
}

export function FormTextArea({ label, ...input }: FieldProps<HTMLTextAreaElement> & { rows?: number }) {
  return (
    <label className="block font-medium">
      {label}
      <textarea className={fieldClass} {...input} />
    </label>
  );
}

export function FormSelect({
  label,
  options,
  placeholder,
  ...input
}: FieldProps<HTMLSelectElement> & { options: string[]; placeholder?: string }) {
  return (
    <label className="block font-medium">
      {label}
      <select className={fieldClass} {...input}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

/** What happened after pressing send. */
export function FormResult({ status }: { status: "idle" | "sending" | "sent" | "error" }) {
  if (status === "sent")
    return (
      <p role="status" className="rounded-lg border border-green-500/40 bg-green-500/10 px-4 py-3 text-center text-green-700 dark:text-green-400">
        Thanks! We&apos;ll get back to you soon.
      </p>
    );
  if (status === "error")
    return (
      <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-center text-red-700 dark:text-red-400">
        That did not send. Please try again, or call +91 98281 60900.
      </p>
    );
  return null;
}
