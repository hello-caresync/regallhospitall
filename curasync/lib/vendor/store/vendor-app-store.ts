'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import {
  ALL_HOSPITALS_CODE,
  DEFAULT_HOSPITAL_CODE,
  resolveActiveHospitalId,
  VENDOR_HOSPITALS,
} from '@/lib/vendor/hospitals';
import { MOCK_ORGANIZATION } from '@/lib/vendor/mock/data';
import { isDemoMode } from '@/lib/shared/demo-mode';
import type { HospitalPartner, VendorOrganization, VendorThemeMode } from '@/lib/vendor/types/domain';

export interface VendorItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  unitPrice: number;
  reorderLevel: number;
}

export interface PurchaseOrder {
  id: string;
  orderNumber: string;
  hospitalId: string;
  vendorId: string;
  status: 'PENDING' | 'DISPATCHED' | 'DELIVERED' | 'CANCELLED';
  totalAmount: number;
  items: Array<{
    name: string;
    quantity: number;
    unitPrice: number;
  }>;
  createdAt: string;
}

export interface VendorSession {
  vendorId: string | null;
  vendorName: string | null;
  email: string | null;
  hospitalId: string | null;
}

const EMPTY_VENDOR_ORG: VendorOrganization = {
  id: '',
  legalName: '',
  tradeName: '',
  gstin: '',
  pan: '',
  vendorRating: 0,
  scorecardGrade: 'C',
  primaryCategory: 'Medicines',
};

export type VendorAppState = {
  organization: VendorOrganization;
  hospitals: HospitalPartner[];
  activeHospitalId: string;
  theme: VendorThemeMode;
  sidebarCollapsed: boolean;
  mfaEnabled: boolean;
  biometricEnabled: boolean;
  realtimeConnected: boolean;
  notificationUnreadCount: number;
  session: VendorSession;
  orders: PurchaseOrder[];
  catalog: VendorItem[];
  setHospitals: (hospitals: HospitalPartner[]) => void;
  setActiveHospitalId: (id: string) => void;
  setTheme: (theme: VendorThemeMode) => void;
  toggleSidebar: () => void;
  setMfaEnabled: (enabled: boolean) => void;
  setBiometricEnabled: (enabled: boolean) => void;
  setRealtimeConnected: (connected: boolean) => void;
  setNotificationUnreadCount: (count: number) => void;
  setSession: (session: VendorSession) => void;
  clearSession: () => void;
  updateOrderStatus: (orderId: string, status: PurchaseOrder['status']) => void;
};

const initialCatalog: VendorItem[] = [
  { id: 'MED-01', name: 'Amoxicillin 500mg', category: 'Antibiotics', stock: 450, unitPrice: 12.5, reorderLevel: 100 },
  { id: 'MED-02', name: 'Paracetamol 650mg', category: 'Analgesics', stock: 1200, unitPrice: 3.2, reorderLevel: 250 },
  { id: 'SUP-01', name: 'Sterile Surgical Gloves (M)', category: 'Consumables', stock: 800, unitPrice: 45.0, reorderLevel: 200 },
  { id: 'SUP-02', name: 'IV Cannula 20G', category: 'Medical Devices', stock: 350, unitPrice: 65.0, reorderLevel: 75 }
];

const initialOrders: PurchaseOrder[] = [
  {
    id: 'PO-9021',
    orderNumber: 'REG-PO-2026-001',
    hospitalId: 'HOSP-01',
    vendorId: 'VEND-01',
    status: 'PENDING',
    totalAmount: 18450,
    items: [
      { name: 'Sterile Surgical Gloves (M)', quantity: 200, unitPrice: 45.0 },
      { name: 'IV Cannula 20G', quantity: 145, unitPrice: 65.0 }
    ],
    createdAt: '2026-09-28T09:30:00.000Z'
  }
];

export const useVendorAppStore = create<VendorAppState>()(
  persist(
    (set) => ({
      organization: isDemoMode() ? MOCK_ORGANIZATION : EMPTY_VENDOR_ORG,
      hospitals: VENDOR_HOSPITALS,
      activeHospitalId: DEFAULT_HOSPITAL_CODE,
      theme: 'light',
      sidebarCollapsed: false,
      mfaEnabled: true,
      biometricEnabled: false,
      realtimeConnected: false,
      notificationUnreadCount: 0,
      session: {
        vendorId: 'VEND-01',
        vendorName: 'Apex Medical Supplies Ltd',
        email: 'vendor.dispatch@apexsupplies.io',
        hospitalId: 'HOSP-01'
      },
      orders: initialOrders,
      catalog: initialCatalog,
      setHospitals: (hospitals) =>
        set((state) => ({
          hospitals,
          activeHospitalId: resolveActiveHospitalId(state.activeHospitalId, hospitals),
        })),
      setActiveHospitalId: (id) => set({ activeHospitalId: id }),
      setTheme: (theme) => set({ theme }),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setMfaEnabled: (enabled) => set({ mfaEnabled: enabled }),
      setBiometricEnabled: (enabled) => set({ biometricEnabled: enabled }),
      setRealtimeConnected: (connected) => set({ realtimeConnected: connected }),
      setNotificationUnreadCount: (count) => set({ notificationUnreadCount: count }),
      setSession: (session) => set({ session }),
      clearSession: () =>
        set({
          session: {
            vendorId: null,
            vendorName: null,
            email: null,
            hospitalId: null,
          },
        }),
      updateOrderStatus: (orderId, status) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
        })),
    }),
    {
      name: 'nexora-vendor-app',
      storage: createJSONStorage(() => (typeof window !== 'undefined' ? localStorage : ({} as Storage))),
      partialize: (s) => ({
        activeHospitalId: s.activeHospitalId,
        theme: s.theme,
        sidebarCollapsed: s.sidebarCollapsed,
        mfaEnabled: s.mfaEnabled,
        biometricEnabled: s.biometricEnabled,
      }),
    },
  ),
);

export function useActiveHospital() {
  return useVendorAppStore((s) => {
    const hospital =
      s.hospitals.find((h) => h.id === s.activeHospitalId) ??
      s.hospitals.find((h) => h.id === ALL_HOSPITALS_CODE) ??
      s.hospitals[0]!;
    return hospital;
  });
}

export function useActiveHospitalCode(): string {
  return useActiveHospital().networkCode;
}

export default useVendorAppStore;