# CareSync / Regal Hospital Management System (HMS) — Comprehensive User & Operational Guide

> **Official Operating Guide for Regal HMS / CareSync Healthcare Platform**  
> **Platform Version:** 2026 Release (Node `HOSP-01`)  
> **Default Workspace Directory:** `/` (Gateway Root)  

---

## Table of Contents
1. [Platform Overview & Architecture](#1-platform-overview--architecture)
2. [Master Authentication & Credentials](#2-master-authentication--credentials)
3. [The 5 Core Dedicated Portals](#3-the-5-core-dedicated-portals)
   - [Super Admin Vault](#31-super-admin-vault-platform-root)
   - [Hospital Admin & Command Center](#32-hospital-admin--command-center)
   - [Doctor & Clinical Care Suite](#33-doctor--clinical-care-suite)
   - [Patient Portal & UHID Desk](#34-patient-portal--uhid-desk)
   - [Vendor & Supply Chain Hub](#35-vendor--supply-chain-hub)
4. [Departmental Operational Modules](#4-departmental-operational-modules)
5. [End-to-End Operational Workflows](#5-end-to-end-operational-workflows)
   - [Workflow A: Outpatient (OPD) Consultation & E-Prescription](#workflow-a-outpatient-opd-consultation--e-prescription)
   - [Workflow B: Inpatient (IPD) Admission to Discharge](#workflow-b-inpatient-ipd-admission-to-discharge)
   - [Workflow C: Emergency & Smart Triage](#workflow-c-emergency--smart-triage)
   - [Workflow D: Laboratory & Radiology Diagnostic Order Cycle](#workflow-d-laboratory--radiology-diagnostic-order-cycle)
   - [Workflow E: Pharmacy Inventory & Billing Settlement](#workflow-e-pharmacy-inventory--billing-settlement)
   - [Workflow F: Onboarding a New Hospital Tenant](#workflow-f-onboarding-a-new-hospital-tenant)
6. [Cloudflare Deployment & Git Synchronization](#6-cloudflare-deployment--git-synchronization)

---

## 1. Platform Overview & Architecture

CareSync (Regal HMS) is a full-stack, enterprise-grade Hospital Management System architected for multi-tenant isolation, real-time clinical workflows, and modular department operations.

```
                                  +---------------------------------------+
                                  |   Gateway Directory (/)               |
                                  +---------------------------------------+
                                                      |
         +--------------------+-----------------------+-----------------------+--------------------+
         |                    |                       |                       |                    |
         v                    v                       v                       v                    v
  [Super Admin Vault] [Hospital Admin]          [Doctor Portal]         [Patient Portal]     [Vendor Hub]
  /superadmin/login   /hospital/login           /doctor/login           /patient/login       /vendor/login
  /super-vault-access /dashboard                /hp-workspace           /patient             /vendor-hub
```

---

## 2. Master Authentication & Credentials

### Super Admin (Platform Root Level 0)
The Super Admin has unrestricted authority across the entire multi-tenant ecosystem, cluster configurations, tenant database provisioning, and operational staff audits.

> **Hardware Token Note:** The hardware token requirement has been removed. You only need the Master Identifier and Passcode.

| Field | Value | Notes |
| :--- | :--- | :--- |
| **Login URL** | `/superadmin/login/` *(or `/super-vault-access/`)* | Full-screen encrypted terminal |
| **Primary Master Identifier** | `admin@regalhealth.io` | Recommended root identifier |
| **Primary Master Passkey** | `Admin@2026` | Default factory password |
| **Alternative Identifier** | `superadmin@regalhms.com` or `platform.root@regalhealth.io` | Fully supported backwards compatibility |
| **Alternative Passkeys** | `RegalAdmin@2026` or `CURA#2026@ROOT_VAULT` | Accepted by security bypass gate |
| **Facility Code** | `HOSP-01` | Regal Hospital Main Node |
| **Password Reset / Bypass** | Click **"Reset or Remove Password"** directly on the login screen to set a custom passcode or enable one-click access without password. |

---

## 3. The 5 Core Dedicated Portals

### 3.1. Super Admin Vault (`/superadmin/login/` & `/super-vault-access/`)
* **Purpose:** Multi-tenant cluster control, database vault management, tenant onboarding, and global staff credentials.
* **Key Capabilities:**
  1. **Hospital Tenant Management:** View, onboard, suspend, or configure hospital nodes (`HOSP-01`, `HOSP-02`, etc.).
  2. **Staff Credentials Vault:** Audit and generate credentials for doctors, nurses, administrators, and lab heads across all tenants.
  3. **Security Bypass Controls:** Instant passcode reset or one-click direct access toggle.

### 3.2. Hospital Admin & Command Center (`/hospital/login/` & `/dashboard`)
* **Purpose:** Facility operations, department head coordination, live bed occupancy, triage oversight, and revenue streams.
* **Key Capabilities:**
  1. **Smart Triage Desk:** Live emergency admissions, bed allocation, and priority scoring.
  2. **Staff Onboarding & Roasters:** Department assignment, shifts, and access levels.
  3. **Financial Ledgers:** Daily collections, pending insurance authorizations, and billing aggregates.

### 3.3. Doctor & Clinical Care Suite (`/doctor/login/` & `/hp-workspace`)
* **Purpose:** Physician workbench for managing assigned patients, examining medical history, prescribing, and ordering diagnostics.
* **Key Capabilities:**
  1. **Live OPD Queue:** See waiting patients in real-time, call next patient, mark no-show or in-consultation.
  2. **Electronic Medical Records (EMR):** Review past visits, allergies, vitals trends, chronic conditions.
  3. **E-Prescription Engine:** Select medicines from pharmacy formulary, dosage, duration, and frequency instructions.
  4. **Diagnostic Requisitions:** Order lab investigations (CBC, Lipid, LFT) and radiology imaging (X-Ray, CT, MRI).

### 3.4. Patient Portal & UHID Desk (`/patient/login/` & `/patient`)
* **Purpose:** Patient-centric desk for appointment booking, tracking medical records, downloading reports, and live queue monitoring.
* **Key Capabilities:**
  1. **Universal Health ID (UHID):** Single identity for patient records across all hospital visits.
  2. **Teleconsultation & Appointments:** Book doctor slots, reschedule, or cancel.
  3. **Prescriptions & Reports:** Download e-prescriptions, lab results, and discharge summaries.
  4. **Live Token Display:** Track waiting room queue status.

### 3.5. Vendor & Supply Chain Hub (`/vendor/login/` & `/vendor-hub`)
* **Purpose:** Supplier collaboration, pharmacy procurement, stock replenishments, and invoice processing.
* **Key Capabilities:**
  1. **Purchase Orders (PO):** View generated purchase orders and acknowledge shipments.
  2. **Batch & Expiry Logging:** Track incoming medicine batches, expiration dates, and batch quality checks.
  3. **Vendor Invoices:** Upload delivery challans and track payment statuses.

---

## 4. Departmental Operational Modules

All modules are accessible via the main dashboard or direct URL routes:

| Module | Route URL | Description |
| :--- | :--- | :--- |
| **Appointments** | `/appointments` | Calendar scheduling, slot booking, doctor availability, patient check-in |
| **OPD** | `/opd` | Outpatient triage, vitals collection, doctor queue allocation |
| **IPD (Inpatient)** | `/ipd` | Ward & bed management, daily doctor rounds, nursing notes |
| **Admissions** | `/admissions` | Bed allocation, admission deposit, emergency intake processing |
| **Emergency (ER)** | `/emergency` | Red/Yellow/Green trauma triage, crash-cart logging, immediate vitals |
| **Patient Directory** | `/patients` | Master patient index, demographic info, UHID generation |
| **EMR / Vault** | `/emr` | Comprehensive lifetime clinical history, encounters, allergies |
| **Consultation** | `/consultation` | Physician consultation workbench and diagnosis entry |
| **Laboratory** | `/laboratory` | Sample collection (phlebotomy), test execution, result validation |
| **Diagnostic Testing**| `/testing` | Pathology & biochemistry panel worklists |
| **Radiology** | `/radiology` | DICOM imaging worklist, PACS integration, radiologist reporting |
| **Pharmacy** | `/pharmacy` | Drug dispensing against e-prescriptions, inventory deduction |
| **Operation Theatre**| `/ot` *(or `/surgery`)* | OT scheduling, surgeon rosters, anesthesia clearance, post-op notes |
| **Billing & Cashier** | `/billing` | Consolidated invoices, insurance claims, cashier receipt generation |
| **Payments** | `/payments` | Cash, card, UPI, and third-party insurance claim settlement |
| **Inventory & Supply**| `/inventory` | Central store stock levels, reorder threshold alerts, batch tracking |
| **Procurement** | `/procurement` | Supplier quotations, purchase requisitions, approval matrices |
| **Human Resources** | `/hr` *(or `/staff`)* | Employee directory, credential management, shift rosters |
| **Assets & Biomedical**| `/assets` | Medical equipment tracking, calibration logs, maintenance schedules |
| **Reports & Analytics**| `/reports` | Hospital KPIs, bed turnover rate, revenue breakdown, clinical audits |

---

## 5. End-to-End Operational Workflows

### Workflow A: Outpatient (OPD) Consultation & E-Prescription
1. **Reception Check-in (`/appointments` or `/opd`):**
   - Patient arrives at hospital reception. Search patient by phone number or UHID.
   - If new, click **"Register Patient"** to issue a unique UHID.
   - Assign the patient to the target doctor's OPD queue. A token number is generated.
2. **Nursing Vitals (`/opd`):**
   - Triage nurse records Blood Pressure, SpO2, Heart Rate, Temperature, Weight, and BMI.
   - Vitals are automatically saved to the patient encounter.
3. **Doctor Consultation (`/doctor` or `/hp-workspace`):**
   - Doctor views patient next in queue and clicks **"Start Consultation"**.
   - Review past medical history and current vitals.
   - Enter Chief Complaints, Clinical Diagnosis (ICD-10), and Clinical Advice.
   - Add Medications via the e-prescription builder (Medicine name, dose, frequency, days).
   - If needed, order diagnostic tests (e.g., Blood Routine, Chest X-Ray).
   - Click **"Finalize & Sign Consultation"**.
4. **Pharmacy & Cashier Settlement:**
   - The e-prescription syncs directly to the Pharmacy module (`/pharmacy`).
   - Lab orders appear in the Laboratory worklist (`/laboratory`).

---

### Workflow B: Inpatient (IPD) Admission to Discharge
1. **Admission Request (`/admissions`):**
   - Initiated by Doctor from OPD/Emergency or direct planned admission.
   - Select Ward Category (General Ward, Semi-Private, Deluxe, ICU, CCU).
   - Assign an available Bed. Collect initial admission advance deposit.
2. **Daily Care & Nursing (`/ipd`):**
   - Nursing staff records shift vitals, IV fluid monitoring, and drug administration rounds.
   - Consulting doctors enter daily clinical progression notes.
3. **Discharge Planning (`/ipd` & `/billing`):**
   - Attending doctor generates Discharge Summary (Treatment given, condition at discharge, medication advice, follow-up date).
   - Pharmacy and Lab clear all pending charges.
   - Cashier in `/billing` reviews consolidated invoice, applies corporate/insurance discounts, and issues receipt.
   - Bed status is marked **"Needs Sanitization"** and then returned to **"Available"**.

---

### Workflow C: Emergency & Smart Triage
1. **Trauma Arrival (`/emergency`):**
   - Rapid patient entry with provisional emergency identifier.
   - Triage categorization:
     - 🔴 **Priority 1 (Red / Resuscitation):** Immediate life-threatening condition (CPR, polytrauma).
     - 🟡 **Priority 2 (Yellow / Urgent):** Severe pain, fractures, acute asthma.
     - 🟢 **Priority 3 (Green / Non-urgent):** Minor injuries, ambulatory.
2. **Immediate Intervention:**
   - Emergency physician orders STAT labs and emergency medication from the Crash Cart.
   - Direct transfer to OT (`/ot`) or ICU (`/ipd`) with one-click transfer action.

---

### Workflow D: Laboratory & Radiology Diagnostic Order Cycle
1. **Sample Phlebotomy (`/laboratory`):**
   - Lab technician sees incoming orders generated by doctor.
   - Click **"Collect Sample"** — barcode label is printed for specimen tube.
2. **Analyzer & Results Entry:**
   - Enter test values (e.g., Hemoglobin, Fasting Glucose, Serum Creatinine).
   - Automated reference range validation highlights abnormal or critical values.
3. **Doctor Verification:**
   - Pathologist reviews and electronically approves the report.
   - Approved report is instantly visible in the Doctor's EMR and Patient Portal.

---

### Workflow E: Pharmacy Inventory & Billing Settlement
1. **Dispensing Counter (`/pharmacy`):**
   - Pharmacist enters Patient Token or UHID to load active e-prescriptions.
   - System auto-checks current stock, batch numbers, and expiry dates.
   - Pharmacist confirms dispensed quantity; inventory automatically decrements.
2. **Invoice Generation (`/billing`):**
   - Pharmacy charges flow directly into the patient's centralized invoice.
   - Cashier accepts payment via Cash, Credit Card, or UPI, and prints GST-compliant receipt.

---

### Workflow F: Onboarding a New Hospital Tenant
1. Log in to the **Super Admin Vault** (`/superadmin/login/`) using:
   - Identifier: `admin@regalhealth.io`
   - Passkey: `Admin@2026`
2. In the Super Admin Vault dashboard, navigate to **Hospital Tenants**.
3. Click **"Onboard Hospital"**:
   - Facility Name (e.g., *Regal Multispeciality - South Campus*)
   - Facility Node Code (e.g., `HOSP-02`)
   - Super Admin & Hospital Admin Contacts
   - Bed Capacity and Specialty Departments
4. Click **"Deploy Tenant Cluster"**. The tenant is immediately provisioned with default departments, standard clinical templates, and initial administrator credentials.

---

## 6. Cloudflare Deployment & Git Synchronization

The web application is deployed on Cloudflare Pages (`regalhospital.pages.dev`).

### To Push Updates to GitHub:
Run the following commands in your terminal at `c:\Users\AISHWARYA\OneDrive\Desktop\caresync\curasync`:

```bash
# Verify status
git status

# Push commits to remote main branch
git push origin main
```

*(If prompted by Windows Git Credential Manager, complete your GitHub authentication in the browser or enter your personal access token).*

Once pushed to `origin/main`, Cloudflare Pages automatically detects the commit, initiates a production build, and deploys the new changes live to `https://regalhospital.pages.dev`.
