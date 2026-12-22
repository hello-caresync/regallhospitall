'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronLeft, Menu, PanelLeftClose, PanelLeftOpen, Wifi, X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';

import { HospitalLogo } from '@/components/common/Logo';
import { HospitalSelector } from '@/components/vendor/HospitalSelector';
import {
  getVendorSession,
  resolveVendorCompanyDisplayName,
} from '@/lib/auth/ecosystem-sessions';
import { VENDOR_NAV_ITEMS, isVendorNavActive } from '@/lib/vendor/navigation';
import { vendorClasses } from '@/lib/vendor/theme';
import { useVendorAppStore } from '@/lib/vendor/store/vendor-app-store';

type VendorShellProps = { children: ReactNode };

export function VendorShell({ children }: VendorShellProps) {
  const pathname = usePathname();
  const collapsed = useVendorAppStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useVendorAppStore((s) => s.toggleSidebar);
  const realtimeConnected = useVendorAppStore((s) => s.realtimeConnected);
  const [companyName, setCompanyName] = useState('Vendor Portal');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setCompanyName(resolveVendorCompanyDisplayName(getVendorSession()));
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const sidebarWidth = collapsed ? 'w-[4.5rem]' : 'w-64';

  return (
    <div className={`min-h-screen text-base ${vendorClasses.canvas}`}>
      {mobileMenuOpen ? (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs md:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden
        />
      ) : null}

      <aside
        className={`fixed top-0 left-0 z-50 flex h-screen flex-col overflow-hidden bg-gradient-to-b from-[#2e1053] via-[#3b1569] to-[#240b42] text-white shadow-xl transition-all duration-200 ${sidebarWidth} ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
        aria-label="Vendor navigation"
      >
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 px-3 pb-3 pt-6">
          {!collapsed ? (
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="inline-flex rounded-xl bg-white px-2.5 py-1.5 shadow-sm">
                <HospitalLogo className="h-7 w-auto max-w-full" />
              </div>
              <p className="truncate text-[11px] font-semibold text-white/85">{companyName}</p>
            </div>
          ) : (
            <div className="mx-auto inline-flex rounded-lg bg-white p-1 shadow-sm">
              <HospitalLogo className="h-6 w-auto" />
            </div>
          )}
          <button
            type="button"
            onClick={toggleSidebar}
            className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        </div>

        <nav className="custom-scrollbar min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-2 py-3">
          <ul className="space-y-1">
            {VENDOR_NAV_ITEMS.map(({ key, label, href, icon: Icon, badge }) => {
              const active = isVendorNavActive(pathname, href);
              const badgeCount = badge;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    title={collapsed ? label : undefined}
                    className={`group flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-medium transition-all ${
                      active
                        ? 'bg-white text-[#2e1053] shadow-sm font-semibold'
                        : 'text-white/85 hover:bg-white/10 hover:text-white'
                    }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden />
                    {!collapsed ? <span className="min-w-0 flex-1 truncate">{label}</span> : null}
                    {!collapsed && badgeCount ? (
                      <span className="rounded-full bg-vendor-secondary/30 px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                        {badgeCount}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-white/10 p-3">
          <Link
            href="/vendor"
            className={`flex items-center justify-center gap-1 rounded-lg border border-white/15 py-2 text-[10px] font-bold text-white/75 hover:text-white ${collapsed ? 'px-1' : 'px-2'}`}
          >
            {!collapsed ? (
              <>
                <ChevronLeft className="h-3 w-3" aria-hidden />
                Gateway
              </>
            ) : (
              '↗'
            )}
          </Link>
        </div>
      </aside>

      <div
        className={`flex min-h-screen flex-col transition-[margin] duration-200 ${collapsed ? 'md:ml-[4.5rem]' : 'md:ml-64'}`}
      >
        <header
          className={`sticky top-0 z-30 flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 backdrop-blur sm:gap-3 sm:px-4 sm:py-3 ${vendorClasses.topBar}`}
        >
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="rounded-lg border border-purple-200 bg-white p-2 text-[#2e1053] md:hidden"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <HospitalSelector />
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-bold ${
                realtimeConnected
                  ? 'border-vendor-success/40 bg-vendor-success/15 text-vendor-charcoal'
                  : 'border-vendor-accent/30 bg-vendor-cream text-vendor-muted'
              }`}
            >
              <Wifi className="h-3 w-3" aria-hidden />
              {realtimeConnected ? 'Live sync' : 'Offline'}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
