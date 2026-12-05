# CareSync / Regal HMS — First-Time User & Testing Guide

> **Live Web App:** `https://regallhospitall.pages.dev/`  
> **Repository:** `https://github.com/hello-caresync/regallhospitall.git`  
> **Default Facility Node:** `HOSP-01` (Regal Multispeciality Hospital)

---

## Quick Start for First-Time Users (Recommended Testing Order)

Follow these steps in order to test the entire Hospital Management System end-to-end as a first-time user:

1. **Log in as Super Admin** (`/superadmin/login/`) → opens the **Super Admin Vault** (`/super-vault-access/`).
2. **Onboard a New Hospital & Hospital Admin** inside the Super Admin Vault.
3. **Log in as the Hospital Admin** (`/hospital/login/`) → opens the **Hospital Command Center** (`/dashboard/`).
4. **Create Doctors & Operational Staff** inside `/dashboard/?tab=staff` (**Doctors & Staff**).
5. **Log in as a Doctor** (`/doctor/login/`) → opens the **Doctor Clinical Terminal** (`/doctor/dashboard/`).
6. **Log in as Staff (Nurse / Receptionist / Pharmacist)** (`/hospital/login/`) → opens `/dashboard/`.
7. **Register & Log in as a Patient** (`/patient/login/`) → opens the **Patient Care Desk** (`/patient/`).
8. **Log in as a Vendor** (`/vendor/login/`) → opens the **Vendor & Supply Hub** (`/vendor-hub/`).

---

## 1. Portal Directory & Default Credentials

### 1.1. Super Admin Vault (`/superadmin/login/` → `/super-vault-access/`)
The Super Admin owns the entire multi-tenant platform, creates hospitals, and manages global access.

> **Note:** The login form starts blank and no hardware token is required.

| Field | Primary Value | Alternative Accepted Values |
| :--- | :--- | :--- |
| **Login URL** | `/superadmin/login/` | `/super-vault-access/` |
| **Platform Master Identifier** | `admin@regalhealth.io` | `superadmin@regalhms.com`, `platform.root@regalhealth.io` |
| **Root Security Passcode** | `Admin@2026` | `RegalAdmin@2026`, `CURA#2026@ROOT_VAULT` |

---

### 1.2. Hospital Admin & Staff Portal (`/hospital/login/` → `/dashboard/`)
Single unified login for **Hospital Admins**, **Nurses**, **Receptionists**, and **Pharmacists** across **all** onboarded hospitals (including `HOSP-01` and any newly created hospital).

| Role | Identifier / Email | Passcode | Destination |
| :--- | :--- | :--- | :--- |
| **Default Hospital Admin (`HOSP-01`)** | `admin@regalhealth.io` | `RegalAdmin@2026!#Key` *(or `RegalAdmin@2026`)* | `/dashboard/` |
| **Default Nurse (`HOSP-01`)** | `priya.nurse@regalhealth.io` *(or `RH-NUR01`)* | `staff123` | `/dashboard/` |
| **Newly Onboarded Hospital Admin** | Email created in Super Admin Vault | Passcode created in Super Admin Vault | `/dashboard/` |
| **Staff Created by Hospital Admin** | Staff Email or Employee ID | Passcode set in Doctors & Staff tab | `/dashboard/` |

---

### 1.3. Doctor Portal (`/doctor/login/` → `/doctor/dashboard/`)
Dedicated clinical workspace for physicians.

- **How to log in:**
  1. Select your **Hospital** from the dropdown (includes `Regal Hospital` and any newly onboarded hospital).
  2. Enter the **Doctor Email or Staff ID** and **Security Passcode** created by the Hospital Admin.
  3. *(Note: Doctors can also sign in via `/hospital/login/`, which automatically routes them to `/doctor/dashboard/`).*

---

### 1.4. Patient Portal (`/patient/login/` → `/patient/`)
Self-service portal for patients.

- **First-time Patient Testing:**
  1. Open `/patient/login/`.
  2. Switch to **Register New**, select the **Hospital**, enter your name, email, 10-digit mobile number, and password.
  3. After registration, you receive a **UHID** (e.g., `NX-PAT-xxxx`) and can book appointments, check live OPD queue tokens, and view lab/prescription records.

---

### 1.5. Vendor & Supply Hub (`/vendor/login/` → `/vendor-hub/`)
Portal for pharmacy/medical suppliers.

| Field | Value |
| :--- | :--- |
| **Default Vendor Email** | `vendor@regalhealth.io` *(or `vendor@supplier.com`)* |
| **Default Vendor Passcode** | `Vendor@2026` |
| **Custom Vendors** | Created by Hospital Admin under `/dashboard/staff-credentials/` → **+ Add Supplier / Vendor** |

---

## 2. Step-by-Step Testing Walkthrough

### Test 1: Super Admin Onboarding a New Hospital
1. Go to **`/superadmin/login/`**.
2. Enter `admin@regalhealth.io` and `Admin@2026`, then click **Enter Root Console →**.
3. On **`/super-vault-access/`**, verify you see the **Hospital Tenant Directory & Credentials** page.
4. Click **+ Onboard New Hospital**:
   - **Hospital Name:** e.g. `ABC Hospital`
   - **Hospital Code:** e.g. `HOSP-001`
   - **City / Location:** e.g. `Bengaluru`
   - **Admin Full Name:** e.g. `ABC Admin`
   - **Admin Email:** e.g. `abcadmin@gmail.com`
   - **Security Passcode:** Click **Generate** or type your own (e.g. `HOSP#ABCADMIN@2026`)
5. Click **Create Hospital & Admin**.
6. **Expected Result:**
   - A success toast appears and the new **ABC Hospital (`HOSP-001`)** card immediately appears in **Active Hospital Blocks**.
   - Clicking the **ABC Hospital** card shows the newly created `Admin` credential (`abcadmin@gmail.com`).

---

### Test 2: Hospital Admin Login & Creating Doctors / Staff
1. Go to **`/hospital/login/`**.
2. Sign in with the Hospital Admin email and passcode you just created (e.g., `abcadmin@gmail.com` / `HOSP#ABCADMIN@2026`).
3. **Expected Result:**
   - You land directly on **`/dashboard/`** (not redirected away).
   - The top header cleanly displays **`ABC Hospital`** and **`HOSP-001`**, with **`● Operational`**.
4. In the left sidebar, click **Doctors & Staff** (`/dashboard/?tab=staff`).
5. Click **+ Add Doctor / Staff** (or **Provision**) and create:
   - **A Doctor** (Role: `Doctor`, Department: `Cardiology`, Fee: `500`, Email: e.g. `doctor1@abchospital.com`, Passcode: e.g. `Doc@2026`).
   - **A Nurse / Receptionist / Pharmacist** (Role: `Nurse`, Email: e.g. `nurse1@abchospital.com`, Passcode: e.g. `Nurse@2026`).
6. **Expected Result:** Both appear immediately in the Doctors & Staff table.

---

### Test 3: Doctor & Staff Portal Logins
1. **Test Doctor Login:**
   - Open **`/doctor/login/`**.
   - Select **`ABC Hospital`** from the hospital dropdown.
   - Enter `doctor1@abchospital.com` and `Doc@2026`.
   - **Expected Result:** Redirects to **`/doctor/dashboard/`** showing the physician workspace.
2. **Test Staff Login:**
   - Open **`/hospital/login/`**.
   - Enter `nurse1@abchospital.com` and `Nurse@2026`.
   - **Expected Result:** Redirects to **`/dashboard/`** with operational staff access.

---

### Test 4: Core Clinical & Operational Modules (Inside `/dashboard/`)
Once logged into `/dashboard/`, verify these modules from the sidebar or direct routes:

| Module | Route | What to Test |
| :--- | :--- | :--- |
| **SmartQ OPD** | `/opd` or `?tab=smartq` | Issue a walk-in OPD token (**+ Issue OPD Token**), select a doctor, and verify the token number increments. |
| **Patients** | `/patients` | Search patients, register a new patient, verify UHID generation. |
| **IPD & Bed Census** | `/ipd` | View ward occupancy, admit a patient to an available bed, discharge a patient. |
| **Emergency Desk** | `/emergency` | Click **Emergency Intake**, assign Red/Yellow/Green triage priority. |
| **Billing & Checkout** | `/billing` | Generate an invoice for OPD/IPD/Pharmacy charges and record payment. |
| **Supply & Orders** | `/procurement` / `/pharmacy` | Check medicine stock levels, batch expiry, and vendor purchase orders. |
| **Staff & Vendor Vault** | `/dashboard/staff-credentials/` | Add/view operational staff and verified vendors for your hospital. |

---

## 3. Troubleshooting Tips for First-Time Testers

- **Browser Storage Notice:** When testing without a live Supabase database write (or when Supabase RLS blocks an insert), newly onboarded hospitals and staff created in the browser are persisted in `localStorage` (`curasync_custom_hospitals` and `curasync_custom_staff`). Use the **same browser** (normal or incognito session) to test logging in with newly created credentials.
- **Role Separation:**
  - Super Admin credentials (`admin@regalhealth.io` / `Admin@2026`) unlock **`/superadmin/login/`**.
  - Hospital Admin credentials (`admin@regalhealth.io` / `RegalAdmin@2026!#Key` or newly onboarded admin credentials) unlock **`/hospital/login/`**.
- **Clearing Stale Sessions:** Click **Sign Out** / **Lock** in the top-right or bottom-left of any portal before switching between Admin, Doctor, Staff, and Patient accounts.

---

## 4. Complete Route Reference

| Route | Portal / Module |
| :--- | :--- |
| `/` | Workspace Directory (Gateway to all 5 portals) |
| `/superadmin/login/` | Super Admin Gateway Login |
| `/super-vault-access/` | Super Admin Multi-Tenant Vault |
| `/hospital/login/` | Unified Hospital Access (Admin, Nurse, Reception, Pharmacy) |
| `/dashboard/` | Hospital Command Center |
| `/dashboard/staff-credentials/` | Hospital Staff & Vendor Governance Vault |
| `/doctor/login/` | Doctor Portal Login |
| `/doctor/dashboard/` | Doctor Clinical Workspace |
| `/patient/login/` | Patient Sign In & Registration |
| `/patient/` | Patient Portal & UHID Desk |
| `/vendor/login/` | Vendor & Supply Hub Login |
| `/vendor-hub/` | Vendor Dashboard |
| `/appointments`, `/opd`, `/ipd`, `/emergency`, `/laboratory`, `/radiology`, `/pharmacy`, `/ot`, `/billing`, `/inventory`, `/hr`, `/reports` | Departmental Operational Modules |
