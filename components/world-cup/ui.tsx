import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { SurvivalStatus } from "@/lib/world-cup/types";

export function ApexCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-2xl border border-apex-line bg-apex-panel p-4 shadow-apex-panel md:p-6 ${className}`}
    >
      {children}
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div>
        {eyebrow ? (
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-apex-yellow-soft">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-xl font-extrabold text-apex-white md:text-2xl">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}

export function Metric({
  label,
  value,
  helper,
  accent = false,
}: {
  label: string;
  value: string;
  helper?: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-xl border border-apex-line-soft bg-apex-panel-soft p-3">
      <p className="text-xs font-medium text-apex-muted">{label}</p>
      <p
        className={`mt-1 text-2xl font-black tabular-nums ${
          accent ? "text-apex-yellow" : "text-apex-white"
        }`}
      >
        {value}
      </p>
      {helper ? <p className="mt-1 text-xs text-apex-muted">{helper}</p> : null}
    </div>
  );
}

export function PrimaryButton({
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      {...props}
      className={`min-h-11 rounded-xl bg-apex-yellow px-5 py-3 text-sm font-extrabold text-black transition hover:brightness-105 ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      {...props}
      className={`min-h-11 rounded-xl border border-apex-line bg-black px-5 py-3 text-sm font-bold text-apex-white transition hover:border-apex-yellow ${className}`}
    >
      {children}
    </button>
  );
}

export function StatusBadge({ status }: { status: SurvivalStatus }) {
  const tone: Record<SurvivalStatus, string> = {
    alive_safe: "border-apex-mint/40 bg-apex-mint/10 text-apex-mint",
    at_risk: "border-apex-yellow/50 bg-apex-yellow/10 text-apex-yellow",
    eliminated: "border-apex-danger/50 bg-apex-danger/10 text-apex-danger",
  };

  const label: Record<SurvivalStatus, string> = {
    alive_safe: "Alive Safe",
    at_risk: "At Risk",
    eliminated: "Eliminated",
  };

  return (
    <span
      className={`inline-flex min-h-8 items-center rounded-full border px-3 text-xs font-extrabold ${tone[status]}`}
    >
      {label[status]}
    </span>
  );
}

export function ProgressBar({
  value,
  className = "",
}: {
  value: number;
  className?: string;
}) {
  return (
    <div className={`h-2 overflow-hidden rounded-full bg-apex-line ${className}`}>
      <div
        className="h-full rounded-full bg-apex-yellow"
        style={{ width: `${Math.max(0, Math.min(value, 100))}%` }}
      />
    </div>
  );
}
