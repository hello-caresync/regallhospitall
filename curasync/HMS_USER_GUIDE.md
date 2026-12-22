# CareSync / Regal Hospital HMS — Complete Tester & User Guide

> **Live Web App:** `https://regallhospitall.pages.dev/`  
> **Repository:** `https://github.com/hello-caresync/regallhospitall.git`  
> **Version:** December 2026 Release  
> **Audience:** QA Testers, Hospital Admins, Doctors, Staff, Vendors, and Patients

---

## 1. Welcome — What Is This Web App?

**CareSync (Regal Hospital Management System / HMIS)** is an all-in-one cloud hospital platform that connects **5 separate portals** into one workflow:

| # | Portal | Who Uses It | Login URL | Main Workspace |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Super Admin Vault** | Platform Owner | `/superadmin/login/` | `/super-vault-access/` |
| 2 | **Hospital Admin & Staff Portal** | Hospital Admin, Nurse, Receptionist, Pharmacist | `/hospital/login/` | `/dashboard/` |
| 3 | **Doctor Portal** | Doctors / Consultants | `/doctor/login/` | `/doctor/dashboard/` |
| 4 | **Patient Portal** | Patients | `/patient/login/` | `/patient/` |
| 5 | **Vendor & Supply Hub** | Medical / Pharmacy Suppliers | `/vendor/login/` | `/vendor/portal/dashboard/` |

From the **Gateway Directory** (`/`), testers can open any of the 5 portals with one click.

---

## 2. Recommended Testing Order (Start Here)

To test the entire hospital workflow from scratch, follow these **8 steps in order**:

1. **Super Admin Login** (`/superadmin/login/`) → Open **Hospital Tenant Directory**.
2. **Onboard a New Hospital & Hospital Admin** (e.g., `ABC Hospital`, code `HOSP-001`).
3. **Hospital Admin Login** (`/hospital/login/`) → Lands directly on **`/dashboard/`**.
4. **Add Doctors, Staff & Vendors** inside **Doctors & Staff** (`/dashboard/?tab=staff`).
5. **Doctor Login** (`/doctor/login/`) → Select the hospital and open **`/doctor/dashboard/`**.
6. **Staff Login** (`/hospital/login/`) → Open **`/dashboard/`** with operational access.
7. **Patient Registration, Profile & Doctor Directory** (`/patient/login/` → `/patient/profile/` → `/patient/doctors/`).
8. **Vendor Login, Purchase Orders & Profile** (`/dashboard/?tab=supply` → `/vendor/login/` → `/vendor/portal/profile/`).

---

## 3. Detailed Step-by-Step Portal Guide

### 3.1. Super Admin Vault (Platform Root)

- **URL:** `/superadmin/login/` → redirects to `/super-vault-access/`
- **Note:** The login form starts **blank** (no pre-filled values, no hardware token required, no reset/remove password button).
- **What to enter:**
  - Use the assigned **Platform Master Identifier** and **Root Security Passcode** provided separately by your project owner.

**What to Test Inside `/super-vault-access/`:**
1. **View Hospital Blocks:** Confirm the page loads immediately (does not get stuck on *"Syncing platform tenant directory..."*).
2. **Onboard New Hospital:** Click **+ Onboard New Hospital** and fill in:
   - **Hospital Name:** e.g., `ABC Hospital` *(letters, numbers, spaces, max 80 chars)*
   - **Hospital Code:** e.g., `HOSP-001` *(uppercase letters, numbers, `-`, max 20 chars)*
   - **City / Location:** e.g., `Bengaluru` *(max 50 chars)*
   - **Admin Full Name:** e.g., `ABC Admin` *(max 60 chars)*
   - **Admin Email:** e.g., `abcadmin@gmail.com` *(max 100 chars)*
   - **Security Passcode:** Click **Generate** or type a passcode
3. Click **Create Hospital & Admin**.
   - **Expected:** The new hospital block appears immediately in **Active Hospital Blocks**.
4. **Inspect Hospital Credentials:** Click the hospital block to view its staff credentials, reveal/copy passcodes, and filter by role (`All | Admin | Doctor | Nurse | Receptionist | Pharmacist`).
5. **Delete Credential:** Click the trash icon next to a non-root hospital credential, confirm the prompt.
   - **Expected:** The credential is removed immediately and stays deleted after refresh.
6. **Lock Terminal:** Click **Lock** to clear the Super Admin session and return to `/superadmin/login/`.

---

### 3.2. Hospital Admin & Staff Portal

- **URL:** `/hospital/login/` → opens **`/dashboard/`** directly
- **Header Check:** Confirm the top bar shows the **clean Hospital Name** + **short code badge** (e.g., `HOSP-001` or `HOSP-01`), **`● Operational`**, and the active section name — **no duplicate long UUIDs**.

**Sidebar Navigation Inside `/dashboard/`:**

| Menu Item | Purpose | What to Test |
| :--- | :--- | :--- |
| **Dashboard** | KPIs & live hospital overview | Check OPD queue, staff counts, bed occupancy, and collections cards |
| **SmartQ OPD** | Outpatient queue & tokens | Click **+ Issue OPD Token**, pick a doctor, verify token generation |
| **Patients** | Master patient directory | Search patients, register walk-in patient, verify UHID |
| **IPD & Bed Census** | Wards & inpatient beds | View occupied/available beds, admit/discharge flow |
| **Emergency Desk** | Trauma & urgent intake | Click **Emergency Intake**, verify Red/Yellow/Green triage priority |
| **Billing & Checkout** | Invoices & receipts | Review charges and record payment |
| **Supply & Orders** | Vendors, stock & POs | Register Supplier, create Purchase Order, verify PO appears immediately and survives refresh |
| **Doctors & Staff** | Create & manage accounts | Add Doctor, Staff, Admin, or Vendor/Supplier; filter tabs; edit/delete |

**How to Add a Doctor, Staff Member, Admin, or Vendor:**
1. Click **Doctors & Staff** (`/dashboard/?tab=staff`).
2. Click **+ Add Staff / Doctor**.
3. Fill in Name, optional Staff ID, **Role** (`Doctor | Staff | Admin | Vendor / Supplier`), Email, Department, and Passcode (or click **Generate**).
4. Click Save.
   - **Expected:** The new account appears immediately in the directory table (use the **`ALL | DOCTOR | STAFF | ADMIN | VENDOR`** filter tabs to view, reveal, or copy credentials).
   - **Note:** Only doctors added for that hospital will appear in the Patient Portal's Doctor Directory for that hospital.

---

### 3.3. Doctor Portal

- **URL:** `/doctor/login/` → opens **`/doctor/dashboard/`**
- *(Doctors can also sign in at `/hospital/login/` and are automatically routed to `/doctor/dashboard/`.)*

**What to Test:**
1. Verify the **Hospital dropdown** loads quickly (does not hang on *"Loading registered hospitals..."*).
2. Select the hospital where the doctor was created.
3. Enter the doctor's **Email / Staff ID** and **Security Passcode**.
4. **Expected:** Opens `/doctor/dashboard/` with the clinician workspace (OPD queue, patient details, consultation notes, prescriptions).

---

### 3.4. Patient Portal

- **URL:** `/patient/login/` → opens **`/patient/`**

**What to Test:**
1. **Register New Patient:**
   - Switch to **Register New**.
   - Select the **Hospital** from the dropdown (e.g., `Regal Hospital` or `ABC Hospital`).
   - Enter Full Name, 10-digit Mobile Number, Email Address, Password, and Confirm Password.
   - Click **Create Patient Account**.
   - **Expected:** No `useCallback` crash, no RLS blocking error, redirects straight to **`/patient/`**.
2. **Complete Profile:**
   - Click **Complete Profile** (or **Profile** in the left sidebar).
   - **Expected:** Opens **`/patient/profile/`** (does **not** bounce back to `/patient/login/`).
   - Fill in Gender, Date of Birth / Age, Address, and Emergency Contact, then save.
3. **Clinician & Doctor Directory (`/patient/doctors/`):**
   - **Expected:** Shows **only** doctors actually saved for the selected hospital.
   - If the hospital has **no** doctors added yet, it displays: *"No doctors currently provisioned for this facility."*
   - Once the Hospital Admin adds a doctor, click **Refresh Directory** and confirm that doctor appears with their department and consultation fee.
4. **Appointments & Prescriptions:**
   - Check `/patient/appointments/` and `/patient/prescriptions/` navigation and empty/populated states.
5. **Sign Out & Sign In Again:**
   - Sign out, return to `/patient/login/`, sign in with the same hospital, mobile number, email, and password.

---

### 3.5. Vendor & Supply Chain Hub

- **URL:** `/vendor/login/` → opens **`/vendor/portal/dashboard/`**
- **Where to create Vendor credentials:**
  - **Option A:** Hospital Portal → **Supply & Orders** (`/dashboard/?tab=supply`) → **Register Supplier**
  - **Option B:** Hospital Portal → **Doctors & Staff** (`/dashboard/?tab=staff`) → **+ Add Staff / Doctor** → Role: **`Vendor / Supplier`**
  - **Option C:** Hospital Portal → `/dashboard/staff-credentials/` → **+ Add Supplier / Vendor**

**What to Test:**
1. **Issue a Purchase Order (as Hospital Admin):**
   - In **Supply & Orders**, click **Raise Purchase Order to Vendor**.
   - Choose the vendor, enter Item Name, SKU Description, Quantity, Unit Price, and Delivery Window.
   - Click **Issue Purchase Order**.
   - **Expected:** Success toast shows the generated `PO-` number, and the order appears **immediately** under **Purchase Orders Issued to Vendors** — and **remains visible after refreshing the page**.
2. **Vendor Dashboard (`/vendor/portal/dashboard/`):**
   - Sign in with the vendor's email and Security PIN.
   - **Expected:**
     - Dark purple sidebar with crisp white text and white **Regal Hospital** logo badge.
     - On mobile screens, hamburger menu opens/closes the slide-over sidebar cleanly.
     - **Total Invoiced** card displays cleanly in green (`bg-emerald-50`) with dark readable numbers.
     - Issued POs appear under **Latest Incoming Orders** with readable PO number, hospital name, item, date, and amount.
     - Click **Accept** or **Reject** — status updates immediately and **survives page refresh**.
3. **Vendor Profile & Settings (`/vendor/portal/profile/`):**
   - **Expected:** Loads the **logged-in vendor's** own details (never another vendor's hardcoded profile).
   - `GSTIN` does not show a red error when empty or `NOT_PROVIDED`.
   - Edit Company Legal Name, GSTIN (optional, 15 chars if entered), Dispatch Email, Phone, and Address → click **Save Changes**.
   - **Expected:** Purple theme, saves to backend + local store, and reflects across the sidebar and Hospital Supply sections.

---

## 4. Input Validation & Security Checks for Testers

Verify these protections across all forms:

- **Length Limits (`maxLength`):** Long strings/code cannot be pasted infinitely into login fields, Hospital Name (`80`), Hospital Code (`20`), City (`50`), Admin Name (`60`), Staff ID (`24`), or Email (`100`).
- **Character Filtering:** Special characters are stripped from name, city, and hospital code fields.
- **Wrong Password Handling:** Entering an incorrect password on any login page displays an error message promptly (never hangs loading for minutes).
- **Role Isolation:** Switching between Super Admin, Hospital Admin, Doctor, Patient, and Vendor accounts should always use **Sign Out** / **Lock** first.

---

## 5. Mobile & Browser Testing Checklist

- Test on **desktop** (Chrome/Edge) and **mobile** (~375–430px width or DevTools mobile mode):
  - No sideways/horizontal page scrolling.
  - Form inputs are easy to tap and do not force zoom on iOS Safari.
  - **Vendor Portal** sidebar opens/closes via the hamburger menu button on mobile.
  - **Hospital Dashboard** sidebar opens/closes via the mobile menu button.
  - Tables scroll smoothly left-to-right on small screens.
- Verify SEO & installability endpoints:
  - `/sitemap.xml` loads properly.
  - `/manifest.webmanifest` loads properly.

---

## 6. Quick Bug-Reporting Template (For Testers)

When reporting an issue, please include:

1. **Page URL:** *(e.g. `https://regallhospitall.pages.dev/dashboard/?tab=supply`)*
2. **Portal / Role:** *(Super Admin / Hospital Admin / Doctor / Staff / Patient / Vendor)*
3. **Device & Browser:** *(e.g. Windows Chrome, Android Chrome, iPhone Safari)*
4. **Steps to Reproduce:** *(1, 2, 3…)*
5. **Expected vs. Actual Result:** *(What should happen vs. what happened)*
6. **Screenshot** *(and browser DevTools Console error if any)*

---

## 7. Complete Route Reference

| Route | Description |
| :--- | :--- |
| `/` | Gateway Directory (all 5 portals) |
| `/superadmin/login/` | Super Admin Login (blank form, no token) |
| `/super-vault-access/` | Super Admin Multi-Tenant Vault & Hospital Onboarding |
| `/hospital/login/` | Unified Hospital Login (Admin, Nurse, Reception, Pharmacy) |
| `/dashboard/` | Hospital Command Center |
| `/dashboard/?tab=staff` | Doctors, Staff, Admin & Vendor Directory |
| `/dashboard/?tab=supply` | Supply, Vendors, Stock & Purchase Orders |
| `/dashboard/staff-credentials/` | Staff & Vendor Access Governance Vault |
| `/doctor/login/` | Doctor Portal Login |
| `/doctor/dashboard/` | Doctor Clinical Workspace |
| `/patient/login/` | Patient Sign In & Registration |
| `/patient/` | Patient Dashboard |
| `/patient/profile/` | Complete / Edit Patient Profile |
| `/patient/doctors/` | Hospital-Scoped Clinician & Doctor Directory |
| `/patient/appointments/` | Patient Appointments |
| `/patient/prescriptions/` | Patient Prescriptions |
| `/vendor/login/` | Vendor & Supply Hub Login |
| `/vendor/portal/dashboard/` | Vendor Dashboard & Incoming Orders |
| `/vendor/portal/profile/` | Vendor Profile & Settings |
