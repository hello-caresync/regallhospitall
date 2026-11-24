"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, Users, Calendar, Bed, Activity, 
  Stethoscope, ShieldAlert, HeartPulse, Scissors, FlaskConical, 
  Binary, Pill, CreditCard, ShieldCheck, ShoppingCart, 
  Package, DollarSign, Users2, CalendarDays, ClipboardCheck, 
  Wrench, Layers, Brush, Ambulance, BarChart3, Settings, 
  DoorOpen, LogOut, UserCheck, TrendingUp, ArrowUpRight, ArrowDownRight, RefreshCw
} from 'lucide-react';

// ==========================================
// 1. 26 ENTERPRISE MODULES NAVIGATION SCHEMA
// ==========================================
const MENU_STRUCTURE = [
  {
    category: "Core Operations",
    items: [
      { title: "Executive Dashboard", path: "/dashboard", icon: LayoutDashboard },
      { title: "Patient Management", path: "/patients", icon: Users },
      { title: "Appointment Management", path: "/appointments", icon: Calendar },
      { title: "Admission Management", path: "/admissions", icon: Bed },
      { title: "Queue Management", path: "/queue", icon: Activity }
    ]
  },
  {
    category: "Clinical Services",
    items: [
      { title: "OPD Management", path: "/opd", icon: Stethoscope },
      { title: "IPD Management", path: "/ipd", icon: Bed },
      { title: "Emergency & Trauma", path: "/emergency", icon: ShieldAlert },
      { title: "Nursing Station", path: "/nursing", icon: HeartPulse },
      { title: "Operation Theatre", path: "/ot", icon: Scissors },
      { title: "Laboratory", path: "/laboratory", icon: FlaskConical },
      { title: "Radiology", path: "/radiology", icon: Binary },
      { title: "Pharmacy", path: "/pharmacy", icon: Pill }
    ]
  },
  {
    category: "Business Operations",
    items: [
      { title: "Billing & Revenue", path: "/billing", icon: CreditCard },
      { title: "Insurance & TPA", path: "/insurance", icon: ShieldCheck },
      { title: "Procurement", path: "/procurement", icon: ShoppingCart },
      { title: "Inventory & Warehouse", path: "/inventory", icon: Package },
      { title: "Finance & Accounting", path: "/finance", icon: DollarSign }
    ]
  },
  {
    category: "Workforce Management",
    items: [
      { title: "Employee Management", path: "/employees", icon: Users2 },
      { title: "Duty Rosters", path: "/rosters", icon: CalendarDays },
      { title: "Attendance & Leave", path: "/attendance", icon: ClipboardCheck }
    ]
  },
  {
    category: "Facility Management",
    items: [
      { title: "Biomedical Equipment", path: "/biomedical", icon: Wrench },
      { title: "Asset Management", path: "/assets", icon: Layers },
      { title: "Housekeeping", path: "/housekeeping", icon: Brush },
      { title: "Ambulance Management", path: "/ambulance", icon: Ambulance }
    ]
  },
  {
    category: "Administration",
    items: [
      { title: "Reports & Analytics", path: "/reports", icon: BarChart3 },
      { title: "Security & Audit", path: "/security", icon: ShieldCheck },
      { title: "System Administration", path: "/admin-settings", icon: Settings }
    ]
  }
];

export default function HighProfessionalDashboard() {
  const pathname = usePathname();

  // ==========================================
  // 2. REAL-TIME EXECUTIVE METRICS STATE
  // ==========================================
  const coreClinicalKPIs = [
    { title: "Live OPD Count", value: "142 Patients", icon: <Users className="w-5 h-5 text-cyan-600" />, trend: "+18% vs yesterday", isUp: true, bg: "bg-cyan-50" },
    { title: "IPD Census", value: "84 Admitted", icon: <Bed className="w-5 h-5 text-indigo-600" />, trend: "86% capacity load", isUp: true, bg: "bg-indigo-50" },
    { title: "Emergency Patients", value: "9 Active", icon: <ShieldAlert className="w-5 h-5 text-rose-600" />, trend: "3 critical red-zone lines", isUp: false, bg: "bg-rose-50" },
    { title: "Today's Admissions", value: "24", icon: <DoorOpen className="w-5 h-5 text-emerald-600" />, trend: "12 OPD / 12 Trauma rooms", isUp: true, bg: "bg-emerald-50" },
    { title: "Today's Discharges", value: "14", icon: <LogOut className="w-5 h-5 text-amber-600" />, trend: "5 pending payment signoff", isUp: true, bg: "bg-amber-50" },
    { title: "Bed Occupancy", value: "84.2%", icon: <Bed className="w-5 h-5 text-purple-600" />, trend: "16 open units unallocated", isUp: true, bg: "bg-purple-50" },
  ];

  const businessFinancialKPIs = [
    { title: "Today's Revenue", value: "₹4,82,900", icon: <TrendingUp className="w-4 h-4 text-emerald-600" />, trend: "+8% above threshold target", isUp: true },
    { title: "Insurance Collection", value: "₹2,10,450", icon: <ShieldCheck className="w-4 h-4 text-blue-600" />, trend: "4 direct TPA settlements clearing", isUp: true },
    { title: "Pharmacy Revenue", value: "₹88,320", icon: <Pill className="w-4 h-4 text-teal-600" />, trend: "1,140 unit dispensary runs", isUp: true },
    { title: "Staff on Duty", value: "62 Personnel", icon: <UserCheck className="w-4 h-4 text-slate-600" />, trend: "12 Doctors / 50 Nursing staff", isUp: false },
  ];

  const liveActivityLog = [
    { id: 1, time: "Just now", tag: "ER", msg: "Critical trauma response dispatch initiated in Red Zone Bay 2." },
    { id: 2, time: "4 mins ago", tag: "FINANCE", msg: "Insurance approval authorization received for invoice #INV-2026-982." },
    { id: 3, time: "12 mins ago", tag: "IPD", msg: "Patient record verification completed for Room 302-A bed allocation." },
    { id: 4, time: "20 mins ago", tag: "LAB", msg: "Stat Blood Panel analysis data pushed directly to attending physician console." },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 font-sans antialiased">
      
      {/* ==========================================
          SIDEBAR NAVIGATION SHELL MODULE
          ========================================== */}
      <aside className="flex h-full w-64 shrink-0 select-none flex-col border-r border-slate-800 bg-slate-900 text-slate-100">
        <div className="border-b border-slate-800 p-5">
          <h1 className="flex items-center gap-2 text-xl font-bold tracking-wider text-cyan-400">
            <span>🏥</span> NEXORA ERP
          </h1>
          <p className="mt-1 font-mono text-sm uppercase tracking-widest text-slate-400">26 Modules Operational</p>
        </div>

        <nav className="scrollbar-thin scrollbar-thumb-slate-800 flex-1 space-y-5 overflow-y-auto p-3">
          {MENU_STRUCTURE.map((section, idx) => (
            <div key={idx} className="space-y-1">
              <h3 className="mb-1 px-3 text-sm font-bold uppercase tracking-wider text-slate-500">
                {section.category}
              </h3>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-100 ${
                        isActive 
                          ? 'bg-cyan-600 font-semibold text-white shadow-sm' 
                          : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                      }`}
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                      <span className="truncate">{item.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
        
        <div className="border-t border-slate-800 bg-slate-950/30 p-3 text-center font-mono text-sm text-slate-500">
          STABLE BUILD V1.0
        </div>
      </aside>

      {/* ==========================================
          DYNAMIC WORKSPACE FRAME / MAIN WORKPLACE
          ========================================== */}
      <main className="h-full flex-1 overflow-y-auto p-8">
        <div className="mx-auto max-w-7xl space-y-10">
          
          {/* Main Action Banner Top Header */}
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Executive Dashboard</h1>
              <p className="mt-2 text-base text-slate-600">Real-time macro operations ledger and performance tracking indicators.</p>
            </div>
            <button
              type="button"
              className="flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition-colors hover:bg-slate-50"
            >
              <RefreshCw className="h-4 w-4 text-slate-400" />
              Refresh Node Data
            </button>
          </div>

          {/* SECTION A: Core Clinical Metrics Grid */}
          <div>
            <h2 className="mb-5 text-xl font-bold text-slate-900 sm:text-2xl">Core Clinical Capacity Metrics</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {coreClinicalKPIs.map((stat, idx) => (
                <div key={idx} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-150 hover:border-slate-300">
                  <div className="space-y-2">
                    <span className="block text-sm font-semibold text-slate-600">{stat.title}</span>
                    <h3 className="text-2xl font-bold tracking-tight text-slate-900">{stat.value}</h3>
                    <span className="block text-sm font-medium text-slate-600">{stat.trend}</span>
                  </div>
                  <div className={`shrink-0 rounded-xl p-3.5 ${stat.bg}`}>
                    {stat.icon}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION B: Revenue & Logistics Grid */}
          <div>
            <h2 className="mb-5 text-xl font-bold text-slate-900 sm:text-2xl">Revenue Logistics & Capital</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {businessFinancialKPIs.map((stat, idx) => (
                <div key={idx} className="flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-slate-300">
                  <div className="flex items-start justify-between">
                    <span className="text-sm font-semibold text-slate-600">{stat.title}</span>
                    <div className="shrink-0 rounded-lg bg-slate-50 p-1.5 text-slate-400">{stat.icon}</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold tracking-tight text-slate-900">{stat.value}</h4>
                    <div className="mt-2 flex items-center gap-1 text-sm font-medium text-slate-600">
                      {stat.isUp ? <ArrowUpRight className="h-4 w-4 text-emerald-500" /> : <ArrowDownRight className="h-4 w-4 text-slate-400" />}
                      <span>{stat.trend}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION C: Live Activity Feed Split Panel */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            
            {/* Live Activity Feed Stream */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900">
                  <Activity className="h-5 w-5 animate-pulse text-cyan-500" /> Live System Activity Feed
                </h3>
                <span className="rounded-md bg-cyan-50 px-3 py-1 text-sm font-semibold uppercase tracking-wider text-cyan-800">Triage Stream</span>
              </div>
              
              <div className="flex-1 divide-y divide-slate-100">
                {liveActivityLog.map((log) => (
                  <div key={log.id} className="flex justify-between gap-6 py-4 first:pt-0 last:pb-0">
                    <div className="min-w-0 flex-1">
                      <p className="text-base font-medium leading-relaxed text-slate-900">
                        <span className="mr-3 inline-flex rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-semibold uppercase tracking-wider text-slate-600">
                          {log.tag}
                        </span>
                        {log.msg}
                      </p>
                    </div>
                    <span className="whitespace-nowrap font-mono text-sm text-slate-600">{log.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hospital KPIs Diagnostic Gauge */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Operational Flow Integrity</h3>
                <p className="mt-2 text-base text-slate-600">Automated systemic processing bottlenecks analysis.</p>
              </div>
              
              <div className="my-6 space-y-4 rounded-xl border border-slate-100 bg-slate-50/50 p-5">
                <div>
                  <div className="mb-2 flex justify-between text-sm font-semibold text-slate-700"><span>Emergency Room Velocity</span><span>92%</span></div>
                  <div className="h-2 w-full rounded-full bg-slate-200"><div className="h-2 rounded-full bg-rose-500" style={{ width: '92%' }} /></div>
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm font-semibold text-slate-700"><span>Lab Diagnostic Turnaround</span><span>78%</span></div>
                  <div className="h-2 w-full rounded-full bg-slate-200"><div className="h-2 rounded-full bg-cyan-500" style={{ width: '78%' }} /></div>
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm font-semibold text-slate-700"><span>Billing Discharge Velocity</span><span>96%</span></div>
                  <div className="h-2 w-full rounded-full bg-slate-200"><div className="h-2 rounded-full bg-emerald-500" style={{ width: '96%' }} /></div>
                </div>
              </div>
              
              <div className="border-t border-slate-100 pt-4 text-center font-mono text-sm text-slate-600">
                AI Optimization Active
              </div>
            </div>

          </div>

        </div>
      </main>

    </div>
  );
}
