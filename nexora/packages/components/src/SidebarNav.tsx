"use client";

import React from 'react';
import { 
  LayoutDashboard, Users, Calendar, Bed, Activity, 
  Stethoscope, ShieldAlert, HeartPulse, Scissors, FlaskConical, 
  Binary, Pill, CreditCard, ShieldCheck, ShoppingCart, 
  Package, DollarSign, Users2, CalendarDays, ClipboardCheck, 
  Wrench, Layers, Brush, Ambulance, BarChart3, Settings 
} from 'lucide-react';

// Unified 26 Module Map Configuration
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

interface SidebarNavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function SidebarNav({ currentPath, onNavigate }: SidebarNavProps) {
  return (
    <aside className="w-66 h-screen bg-[#0b1329] text-slate-200 flex flex-col border-r border-[#1c2541] shrink-0 select-none">
      {/* Premium Navy Brand Header */}
      <div className="p-5 border-b border-[#1c2541] bg-[#080f21]">
        <h1 className="text-md font-bold tracking-wider text-blue-400 flex items-center gap-2">
          <span className="text-base">🏥</span> NEXORA ERP
        </h1>
        <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1 font-mono">
          Enterprise Health Engine
        </p>
      </div>

      {/* Scrollable Navigation Block */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-5 scrollbar-thin scrollbar-thumb-slate-800">
        {MENU_STRUCTURE.map((section, idx) => (
          <div key={idx} className="space-y-1">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-1 opacity-60">
              {section.category}
            </h3>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentPath === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => onNavigate(item.path)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-150 ${
                      isActive 
                        ? 'bg-[#1e3a8a] text-white shadow-md shadow-blue-900/20 font-semibold border-l-2 border-blue-400 pl-2.5' 
                        : 'text-slate-400 hover:bg-[#1c2541]/50 hover:text-slate-200'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                    <span className="truncate">{item.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      
      {/* Corporate Environment Footer */}
      <div className="p-3.5 border-t border-[#1c2541] bg-[#080f21] text-[10px] text-slate-500 text-center font-mono">
        SYS.ENV // V1.0.0-PRO
      </div>
    </aside>
  );
}