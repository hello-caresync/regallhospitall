# Regal Hospital HMS — Simple Testing Guide

**Website:** https://regallhospitall.pages.dev/

Follow these **7 simple steps** in order to test the whole app.

---

## Step 1: Open the Home Page

1. Open **https://regallhospitall.pages.dev/**
2. You will see **5 buttons** (one for each portal):
   - **Super Admin Vault**
   - **Hospital Admin Portal**
   - **Doctor Portal**
   - **Patient Portal**
   - **Vendor & Supply Hub**

---

## Step 2: Create a Hospital (Super Admin)

1. Click **Super Admin Vault**.
2. Enter the **Email** and **Password** given to you by the owner.
3. Click **Enter Root Console**.
4. Click **+ Onboard New Hospital**.
5. Fill in:
   - **Hospital Name** (example: `ABC Hospital`)
   - **Hospital Code** (example: `HOSP-001`)
   - **City** (example: `Bengaluru`)
   - **Admin Name** (example: `Raju Admin`)
   - **Admin Email** (example: `rajuadmin@gmail.com`)
   - **Password** (click **Generate** and **save it**)
6. Click **Create Hospital & Admin**.
7. **Check:** Your new hospital card appears on the screen right away.

---

## Step 3: Add a Doctor, Staff & Vendor (Hospital Admin)

1. Go back to the Home Page and click **Hospital Admin Portal**.
2. Log in with the **Admin Email** and **Password** you created in Step 2.
3. **Check:** You land directly on the **Dashboard**.
4. In the left menu, click **Doctors & Staff**.
5. Click **+ Add Staff / Doctor** and add 3 people:
   - **1 Doctor** (Role: `Doctor`, add email, fee, and password)
   - **1 Staff** (Role: `Staff`, add email and password)
   - **1 Vendor** (Role: `Vendor / Supplier`, add company name, email, and password)
6. **Check:** Use the tabs (**ALL**, **DOCTOR**, **STAFF**, **ADMIN**, **VENDOR**) to see everyone you added.

---

## Step 4: Test the Hospital Features

Inside the **Hospital Admin** portal, click each menu item on the left:

- **SmartQ OPD:** Click **+ Issue OPD Token** to give a patient a token number.
- **Patients:** Search or view patient details.
- **IPD & Bed Census:** Check beds and rooms.
- **Emergency Desk:** Click **Emergency Intake** for urgent patients.
- **Billing & Checkout:** Check bills and payments.
- **Supply & Orders:**
  1. Click **Raise Purchase Order to Vendor**.
  2. Pick your **Vendor**, enter an item name, quantity, and price.
  3. Click **Issue Purchase Order**.
  4. **Check:** The order appears right away under **Purchase Orders Issued to Vendors**.
  5. Refresh the page — **the order must still be there**.

---

## Step 5: Test the Doctor Portal

1. Log out from Hospital Admin.
2. Open **Doctor Portal** from the Home Page.
3. Pick your **Hospital** from the dropdown.
4. Enter the **Doctor Email** and **Password** from Step 3.
5. **Check:** You see the Doctor Dashboard.

---

## Step 6: Test the Patient Portal

1. Open **Patient Portal** from the Home Page.
2. Click **Register New**.
3. Pick your **Hospital**, enter your **Name**, **10-digit Mobile**, **Email**, and **Password**.
4. Click **Create Patient Account**.
5. **Check:** You land on the Patient Dashboard.
6. Click **Complete Profile** → fill in your details and click **Save**.
7. Click **Doctors** in the left menu.
   - **Check:** You see **only** the doctor(s) added for your hospital.
   - *(If no doctor was added yet, you see a message saying no doctors are available.)*

---

## Step 7: Test the Vendor Portal

1. Open **Vendor & Supply Hub** from the Home Page.
2. Log in with the **Vendor Email** and **Password** from Step 3.
3. **Check on Dashboard:**
   - You see the order you created in Step 4.
   - Click **Accept** (or **Reject**) and refresh the page to make sure the status stays saved.
4. Click **Profile & Settings** in the left menu.
   - Enter your company name, phone, address, and optional GSTIN.
   - Click **Save Changes**.
   - **Check:** A green success message appears and your details stay saved.

---

## Quick Mobile Check

Open the website on your **phone**:
- Check that nothing is cut off on the right side.
- Check that the menu button (top left) opens and closes properly.
- Check that every form is easy to type in.

---

## How to Report a Bug

If anything does not work, send a message with:
1. **Which step** you were on (example: *Step 4 — Supply & Orders*)
2. **What happened** (example: *Button did not save*)
3. **A screenshot**
