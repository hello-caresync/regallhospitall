'use client';

import type { LucideIcon } from 'lucide-react';
import { ArrowUpRight, RefreshCw } from 'lucide-react';
import type { ReactNode } from 'react';

export type ModuleKpi = {
  title: string;
  value: string;
  trend: string;
  icon: LucideIcon;
  iconClassName?: string;
  bg?: string;
};

export type ModulePanel = {
  title: string;
  description?: string;
  placeholder?: string;
  children?: ReactNode;
  span?: 'default' | 'wide';
};

export type ModulePageShellProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  badge?: string;
  kpis?: ModuleKpi[];
  panels: ModulePanel[];
};

export function ModulePageShell({
  title,
  description,
  icon: HeaderIcon,
  badge = 'Nexora ERP Module',
  kpis = [],
  panels,
}: ModulePageShellProps) {
  return (
    <div className="min-h-screen bg-slate-50 antialiased font-sans">
      <main className="mx-auto max-w-7xl space-y-8 p-8">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="rounded-xl border border-cyan-100 bg-cyan-50 p-3 shadow-sm">
              <HeaderIcon className="h-6 w-6 text-cyan-600" />
            </div>
            <div>
              <div className="mb-1 flex items-center gap-2">
                <span className="rounded-full bg-cyan-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-cyan-700">
                  {badge}
                </span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
              <p className="mt-0.5 text-xs text-slate-500">{description}</p>
            </div>
          </div>
          <button
            type="button"
            className="flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 shadow-sm transition-colors hover:bg-slate-50"
          >
            <RefreshCw className="h-3.5 w-3.5 text-slate-400" />
            Refresh Module Data
          </button>
        </div>

        {kpis.length > 0 && (
          <section>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">
              Operational Metrics
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {kpis.map((kpi) => {
                const KpiIcon = kpi.icon;
                return (
                  <div
                    key={kpi.title}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-150 hover:border-slate-300"
                  >
                    <div className="space-y-1.5">
                      <span className="block text-xs font-semibold text-slate-500">{kpi.title}</span>
                      <h3 className="text-2xl font-bold tracking-tight text-slate-900">{kpi.value}</h3>
                      <span className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
                        <ArrowUpRight className="h-3 w-3 text-emerald-500" />
                        {kpi.trend}
                      </span>
                    </div>
                    <div className={`shrink-0 rounded-xl p-3.5 ${kpi.bg ?? 'bg-slate-50'}`}>
                      <KpiIcon className={`h-5 w-5 ${kpi.iconClassName ?? 'text-slate-600'}`} />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {panels.map((panel) => (
            <div
              key={panel.title}
              className={`flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm ${
                panel.span === 'wide' ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="mb-4">
                <h3 className="text-sm font-bold text-slate-900">{panel.title}</h3>
                {panel.description && (
                  <p className="mt-0.5 text-xs text-slate-400">{panel.description}</p>
                )}
              </div>
              {panel.children ?? (
                <div className="flex flex-1 items-center justify-center rounded-lg border-2 border-dashed border-slate-200 bg-slate-50/50 p-8 text-center text-sm text-slate-400">
                  {panel.placeholder ?? 'Module workspace loading…'}
                </div>
              )}
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
