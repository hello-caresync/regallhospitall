import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  Ambulance,
  BarChart3,
  Bed,
  Binary,
  Brush,
  Calendar,
  CalendarDays,
  ClipboardCheck,
  CreditCard,
  DollarSign,
  FlaskConical,
  HeartPulse,
  Layers,
  LayoutDashboard,
  Package,
  Pill,
  Scissors,
  Settings,
  ShieldAlert,
  ShieldCheck as AuditIcon,
  ShoppingCart,
  Stethoscope,
  Users,
  Users2,
  Wrench,
} from 'lucide-react';

export const NEXORA_MODULE_CATEGORIES = [
  'Core Operations',
  'Clinical Services',
  'Business Operations',
  'Workforce Management',
  'Facility Management',
  'Administration',
] as const;

export type NexoraModuleCategory = (typeof NEXORA_MODULE_CATEGORIES)[number];

export type NexoraModuleNavItem = {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
};

export type NexoraModuleGroup = {
  category: NexoraModuleCategory;
  modules: NexoraModuleNavItem[];
};

export const NEXORA_MODULES: NexoraModuleGroup[] = [
  {
    category: 'Core Operations',
    modules: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        href: '/hospital/dashboard',
        icon: LayoutDashboard,
      },
      {
        id: 'patient-management',
        label: 'Patient Management',
        href: '/hospital/patients',
        icon: Users,
      },
      {
        id: 'appointment-management',
        label: 'Appointment Management',
        href: '/hospital/appointments',
        icon: Calendar,
      },
      {
        id: 'admission-management',
        label: 'Admission Management',
        href: '/hospital/admissions',
        icon: Bed,
      },
      {
        id: 'queue-management',
        label: 'Queue Management',
        href: '/hospital/queue',
        icon: Activity,
      },
    ],
  },
  {
    category: 'Clinical Services',
    modules: [
      {
        id: 'opd',
        label: 'OPD',
        href: '/hospital/opd',
        icon: Stethoscope,
      },
      {
        id: 'ipd',
        label: 'IPD',
        href: '/hospital/ipd',
        icon: HeartPulse,
      },
      {
        id: 'emergency-trauma',
        label: 'Emergency & Trauma',
        href: '/hospital/emergency',
        icon: ShieldAlert,
      },
      {
        id: 'nursing-station',
        label: 'Nursing Station',
        href: '/hospital/nursing',
        icon: HeartPulse,
      },
      {
        id: 'operation-theatre',
        label: 'Operation Theatre',
        href: '/hospital/ot',
        icon: Scissors,
      },
      {
        id: 'laboratory',
        label: 'Laboratory',
        href: '/hospital/laboratory',
        icon: FlaskConical,
      },
      {
        id: 'radiology',
        label: 'Radiology',
        href: '/hospital/radiology',
        icon: Binary,
      },
      {
        id: 'pharmacy',
        label: 'Pharmacy',
        href: '/hospital/pharmacy',
        icon: Pill,
      },
    ],
  },
  {
    category: 'Business Operations',
    modules: [
      {
        id: 'billing-revenue',
        label: 'Billing & Revenue',
        href: '/hospital/billing',
        icon: CreditCard,
      },
      {
        id: 'insurance-tpa',
        label: 'Insurance & TPA',
        href: '/hospital/insurance',
        icon: Layers,
      },
      {
        id: 'procurement',
        label: 'Procurement',
        href: '/hospital/procurement',
        icon: ShoppingCart,
      },
      {
        id: 'inventory-warehouse',
        label: 'Inventory & Warehouse',
        href: '/hospital/inventory',
        icon: Package,
      },
      {
        id: 'finance-accounting',
        label: 'Finance & Accounting',
        href: '/hospital/finance',
        icon: DollarSign,
      },
    ],
  },
  {
    category: 'Workforce Management',
    modules: [
      {
        id: 'employee-management',
        label: 'Employee Management',
        href: '/hospital/staff/employees',
        icon: Users2,
      },
      {
        id: 'duty-rosters',
        label: 'Duty Rosters',
        href: '/hospital/staff/shifts',
        icon: CalendarDays,
      },
      {
        id: 'attendance-leave',
        label: 'Attendance & Leave',
        href: '/hospital/staff/attendance',
        icon: ClipboardCheck,
      },
    ],
  },
  {
    category: 'Facility Management',
    modules: [
      {
        id: 'biomedical-equipment',
        label: 'Biomedical Equipment',
        href: '/hospital/facilities/biomedical',
        icon: Wrench,
      },
      {
        id: 'asset-management',
        label: 'Asset Management',
        href: '/hospital/assets',
        icon: Layers,
      },
      {
        id: 'housekeeping',
        label: 'Housekeeping',
        href: '/hospital/facilities/housekeeping',
        icon: Brush,
      },
      {
        id: 'ambulance-management',
        label: 'Ambulance Management',
        href: '/hospital/ambulance',
        icon: Ambulance,
      },
    ],
  },
  {
    category: 'Administration',
    modules: [
      {
        id: 'reports-analytics',
        label: 'Reports & Analytics',
        href: '/hospital/reports',
        icon: BarChart3,
      },
      {
        id: 'security-audit',
        label: 'Security & Audit',
        href: '/hospital/security',
        icon: AuditIcon,
      },
      {
        id: 'system-administration',
        label: 'System Administration',
        href: '/hospital/settings',
        icon: Settings,
      },
    ],
  },
];

export type NexoraModuleId = NexoraModuleGroup['modules'][number]['id'];

export const NEXORA_MODULE_COUNT = NEXORA_MODULES.reduce(
  (count, group) => count + group.modules.length,
  0,
);
