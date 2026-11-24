'use client';

import type { ReactNode } from 'react';

export interface AppShellProps {
  title: string;
  subtitle?: string;
  badge?: string;
  headerAction?: ReactNode;
  sidebar?: ReactNode;
  children: ReactNode;
}

export function AppShell({
  title,
  subtitle,
  badge,
  headerAction,
  sidebar,
  children,
}: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#eef1f5]">
      <header className="sticky top-0 z-30 flex h-11 items-center justify-between border-b border-slate-800 bg-[#0a0e14] px-3 sm:px-4">
        <div>
          {subtitle && (
            <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">
              {subtitle}
            </p>
          )}
          <h1 className="text-sm font-bold leading-tight text-white">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
          {badge && (
            <span className="hidden rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-400 sm:inline">
              {badge}
            </span>
          )}
          {headerAction}
        </div>
      </header>
      <div className="flex flex-1 flex-col lg:flex-row">
        {sidebar && (
          <aside className="w-full shrink-0 border-b border-slate-200 bg-white lg:w-52 lg:border-b-0 lg:border-r">
            {sidebar}
          </aside>
        )}
        <main className="flex-1 overflow-y-auto p-3">{children}</main>
      </div>
    </div>
  );
}
