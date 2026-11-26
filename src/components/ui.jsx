// Small shared UI pieces used by the forms, dashboard and student area.

export const inputClass =
  "w-full rounded-2xl border border-black/15 bg-white px-4 py-3 text-sm outline-none focus:border-ink";

export function Field({ label, error, children, hint }) {
  return (
    <label className="block space-y-1.5 text-sm font-medium">
      <span>{label}</span>
      {children}
      {hint && !error && <span className="block text-xs font-normal text-ink-soft">{hint}</span>}
      {error && <span className="block text-xs font-normal text-red-700">{error}</span>}
    </label>
  );
}

const statusStyles = {
  new: "bg-[#d7f4fd] text-[#0b5a72]",
  reviewing: "bg-lilac text-[#3b3486]",
  accepted: "bg-[#dff3e4] text-[#1f6b35]",
  approved: "bg-[#dff3e4] text-[#1f6b35]",
  declined: "bg-[#fbe4e4] text-[#8f2424]",
};

export function StatusPill({ status }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyles[status] || "bg-mist"}`}>
      {status}
    </span>
  );
}

export function ProgressBar({ value }) {
  return (
    <div className="h-2 w-full rounded-full bg-mist" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-2 rounded-full bg-ink" style={{ width: `${value}%` }} />
    </div>
  );
}

export function DemoNote({ children }) {
  return (
    <p className="rounded-2xl border border-dashed border-ink/30 bg-white px-4 py-3 text-xs text-ink-soft">
      {children}
    </p>
  );
}
