type IconComponent = React.ComponentType<{ className?: string }>;

export const field =
  "w-full rounded-xl border border-med/25 bg-white px-4 py-2.5 outline-none transition focus:border-med focus:ring-2 focus:ring-coral/50";
export const btnPrimary =
  "rounded-lg bg-med px-5 py-2 font-semibold text-white transition hover:bg-med-dark disabled:opacity-60";
export const btnOutline =
  "rounded-lg border border-med px-5 py-2 font-semibold text-med transition hover:bg-med hover:text-white disabled:opacity-60";
export const btnDanger =
  "rounded-lg border border-coral px-4 py-2 text-sm font-semibold text-coral transition hover:bg-coral/10 disabled:opacity-60";

export function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-3xl font-bold text-med-dark">{title}</h1>
        {subtitle && <p className="mt-1 text-ink/70">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-med/10 bg-white p-5 shadow-sm ${className}`}>{children}</div>;
}

const badgeStyles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-sky-100 text-sky-800",
  in_consultation: "bg-violet-100 text-violet-800",
  completed: "bg-emerald-100 text-emerald-800",
  paid: "bg-emerald-100 text-emerald-800",
  awaiting_payment: "bg-orange-100 text-orange-800",
  rejected: "bg-rose-100 text-rose-800",
  cancelled: "bg-slate-200 text-slate-700",
  failed: "bg-rose-100 text-rose-800",
  refunded: "bg-slate-200 text-slate-700",
  approved: "bg-emerald-100 text-emerald-800",
  suspended: "bg-slate-200 text-slate-700",
  active: "bg-emerald-100 text-emerald-800",
  inactive: "bg-rose-100 text-rose-800",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold capitalize ${badgeStyles[status] || "bg-slate-100 text-slate-700"}`}>
      {status.replace(/_/g, " ")}
    </span>
  );
}

export function EmptyState({ Icon, title, text }: { Icon: IconComponent; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-med/25 bg-white px-6 py-14 text-center">
      <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-mint text-3xl text-med">
        <Icon />
      </span>
      <h2 className="text-xl font-bold text-med-dark">{title}</h2>
      <p className="mt-1 text-ink/70">{text}</p>
    </div>
  );
}

export function ListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4" role="status" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="h-40 animate-pulse rounded-2xl bg-med/10" />
      ))}
    </div>
  );
}