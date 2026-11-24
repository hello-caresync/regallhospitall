import type { LucideIcon } from 'lucide-react';

export interface MetricCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  warn?: boolean;
}

export function MetricCard({ label, value, icon: Icon, warn }: MetricCardProps) {
  return (
    <div
      className={`rounded-lg border bg-white p-3 shadow-sm ${warn ? 'border-rose-300 ring-1 ring-rose-100' : 'border-slate-200'}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</p>
          <p className="mt-1 font-mono text-lg font-bold tabular-nums text-slate-800">{value}</p>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100">
          <Icon className="h-4 w-4 text-slate-600" />
        </span>
      </div>
    </div>
  );
}
