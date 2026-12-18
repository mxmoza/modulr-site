/** Petits éléments partagés par les formulaires. */

export function Field({
  label,
  hint,
  required,
  optionalLabel,
  children,
  className = "",
}: {
  label: string;
  hint?: string;
  required?: boolean;
  optionalLabel?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="label">
        {label}
        {!required && optionalLabel && <span className="ml-1.5 font-normal text-ash">({optionalLabel})</span>}
      </span>
      {children}
      {hint && <span className="mt-1.5 block text-xs leading-relaxed text-ash">{hint}</span>}
    </label>
  );
}

/** Champ piège anti-robots (caché des humains et des lecteurs d'écran). */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SuccessPanel({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div role="status" className="crop-marks border border-violet/60 bg-violet/5 p-8">
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-violet" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M7 12.5l3.2 3.2L17 9" />
      </svg>
      <h2 className="mt-4 text-2xl font-extrabold uppercase tracking-tight">{title}</h2>
      <p className="mt-2 max-w-xl leading-relaxed text-ash">{text}</p>
      {children}
    </div>
  );
}

export function ErrorText({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="border-l-2 border-red-400 bg-red-400/5 px-4 py-3 text-sm text-red-200">
      {children}
    </p>
  );
}
