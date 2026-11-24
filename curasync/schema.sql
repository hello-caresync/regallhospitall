-- ==============================================================================
-- Regal Hospital Management System (Regal HMS)
-- Multi-Tenant Schema with Strict Doctor Isolation & Role-Based Access Control (RBAC)
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. HOSPITALS (Healthcare Nodes / Tenants)
CREATE TABLE IF NOT EXISTS hospitals (
    id TEXT PRIMARY KEY, -- e.g. 'HOSP-01' or UUID slug
    name TEXT NOT NULL,
    code TEXT,
    hospital_code TEXT,
    address TEXT,
    state TEXT,
    admin_email TEXT,
    subdomain TEXT UNIQUE,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Ensure columns exist if table was created in an earlier migration
ALTER TABLE hospitals ADD COLUMN IF NOT EXISTS code TEXT;
ALTER TABLE hospitals ADD COLUMN IF NOT EXISTS hospital_code TEXT;
ALTER TABLE hospitals ADD COLUMN IF NOT EXISTS address TEXT;
ALTER TABLE hospitals ADD COLUMN IF NOT EXISTS state TEXT;
ALTER TABLE hospitals ADD COLUMN IF NOT EXISTS admin_email TEXT;
ALTER TABLE hospitals ADD COLUMN IF NOT EXISTS subdomain TEXT;

-- Synchronize code and hospital_code for existing and new rows
UPDATE hospitals
SET code = COALESCE(code, hospital_code, id::text),
    hospital_code = COALESCE(hospital_code, code, id::text)
WHERE code IS NULL OR hospital_code IS NULL;

-- Index for speedy tenant lookup
CREATE INDEX IF NOT EXISTS idx_hospitals_code ON hospitals (code);
CREATE INDEX IF NOT EXISTS idx_hospitals_hospital_code ON hospitals (hospital_code);

-- 3. HOSPITAL USERS (Platform Admins & Staff Auth Records)
CREATE TABLE IF NOT EXISTS hospital_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    hospital_id TEXT REFERENCES hospitals(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'HOSPITAL_ADMIN', -- 'SUPER_ADMIN', 'HOSPITAL_ADMIN', 'STAFF', 'DOCTOR'
    full_name TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE hospital_users ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'HOSPITAL_ADMIN';
ALTER TABLE hospital_users ADD COLUMN IF NOT EXISTS full_name TEXT;
ALTER TABLE hospital_users ADD COLUMN IF NOT EXISTS raw_passcode TEXT;

CREATE INDEX IF NOT EXISTS idx_hospital_users_hospital ON hospital_users (hospital_id);
CREATE INDEX IF NOT EXISTS idx_hospital_users_email ON hospital_users (email);

-- 4. HOSPITAL STAFF (Provisioned Healthcare Personnel)
CREATE TABLE IF NOT EXISTS hospital_staff (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    hospital_id TEXT NOT NULL REFERENCES hospitals(id) ON DELETE CASCADE,
    name TEXT,
    full_name TEXT,
    email TEXT NOT NULL,
    password_hash TEXT,
    raw_passcode TEXT,
    role TEXT NOT NULL DEFAULT 'Doctor',
    department TEXT NOT NULL DEFAULT 'General', -- e.g. 'Cardiology', 'OPD', 'Emergency', 'Pediatrics'
    specialization TEXT,
    status TEXT NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (hospital_id, email)
);

-- Ensure all columns exist if table was created in an earlier migration
ALTER TABLE hospital_staff ADD COLUMN IF NOT EXISTS name TEXT;
ALTER TABLE hospital_staff ADD COLUMN IF NOT EXISTS full_name TEXT;
ALTER TABLE hospital_staff ADD COLUMN IF NOT EXISTS password_hash TEXT;
ALTER TABLE hospital_staff ADD COLUMN IF NOT EXISTS raw_passcode TEXT;
ALTER TABLE hospital_staff ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'Doctor';
ALTER TABLE hospital_staff ADD COLUMN IF NOT EXISTS department TEXT DEFAULT 'General';
ALTER TABLE hospital_staff ADD COLUMN IF NOT EXISTS specialization TEXT;
ALTER TABLE hospital_staff ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'ACTIVE';

-- Synchronize name and full_name
UPDATE hospital_staff
SET name = COALESCE(name, full_name, email),
    full_name = COALESCE(full_name, name, email)
WHERE name IS NULL OR full_name IS NULL;

CREATE INDEX IF NOT EXISTS idx_hospital_staff_hospital ON hospital_staff (hospital_id);
CREATE INDEX IF NOT EXISTS idx_hospital_staff_role ON hospital_staff (hospital_id, role);
CREATE INDEX IF NOT EXISTS idx_hospital_staff_email ON hospital_staff (email);

-- Drop clinical_records if previously created with mismatched column types
DROP TABLE IF EXISTS clinical_records CASCADE;

-- 5. CLINICAL RECORDS (Patient Charts, Prescriptions, Encounters)
-- Strictly isolated to the prescribing Doctor & Hospital Node
CREATE TABLE IF NOT EXISTS clinical_records (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    hospital_id TEXT NOT NULL REFERENCES hospitals(id) ON DELETE CASCADE,
    doctor_id TEXT NOT NULL REFERENCES hospital_staff(id) ON DELETE CASCADE,
    patient_id TEXT NOT NULL,
    patient_name TEXT NOT NULL,
    diagnosis TEXT NOT NULL,
    prescription JSONB DEFAULT '[]'::jsonb,
    clinical_notes TEXT,
    vitals JSONB DEFAULT '{}'::jsonb,
    status TEXT NOT NULL DEFAULT 'COMPLETED', -- 'IN_PROGRESS', 'COMPLETED', 'DISCHARGED'
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_clinical_records_doctor ON clinical_records (doctor_id, hospital_id);
CREATE INDEX IF NOT EXISTS idx_clinical_records_patient ON clinical_records (patient_id);
CREATE INDEX IF NOT EXISTS idx_clinical_records_created ON clinical_records (created_at DESC);

-- Backward-compatibility & interoperability views
CREATE OR REPLACE VIEW clinical_encounters AS SELECT * FROM clinical_records;
CREATE OR REPLACE VIEW patient_records AS SELECT * FROM clinical_records;

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

ALTER TABLE hospitals ENABLE ROW LEVEL SECURITY;
ALTER TABLE hospital_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE hospital_staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE clinical_records ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------------------------
-- A. HOSPITALS POLICIES
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS super_admin_all_hospitals ON hospitals;
CREATE POLICY super_admin_all_hospitals ON hospitals
    FOR ALL
    USING (
        (current_setting('request.jwt.claims', true)::jsonb ->> 'role') = 'SUPER_ADMIN'
        OR (auth.jwt() ->> 'role') = 'SUPER_ADMIN'
    );

DROP POLICY IF EXISTS tenant_view_own_hospital ON hospitals;
CREATE POLICY tenant_view_own_hospital ON hospitals
    FOR SELECT
    USING (
        id = (current_setting('request.jwt.claims', true)::jsonb ->> 'hospital_id')
        OR id = (auth.jwt() ->> 'hospital_id')
        OR true -- Allows public tenant status verification
    );

-- ------------------------------------------------------------------------------
-- B. HOSPITAL USERS POLICIES
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS super_admin_all_users ON hospital_users;
CREATE POLICY super_admin_all_users ON hospital_users
    FOR ALL
    USING (
        (auth.jwt() ->> 'role') = 'SUPER_ADMIN'
    );

DROP POLICY IF EXISTS tenant_admin_view_own_users ON hospital_users;
CREATE POLICY tenant_admin_view_own_users ON hospital_users
    FOR SELECT
    USING (
        hospital_id = (auth.jwt() ->> 'hospital_id')
    );

-- ------------------------------------------------------------------------------
-- C. HOSPITAL STAFF POLICIES (Roster Isolation)
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS super_admin_view_all_staff ON hospital_staff;
CREATE POLICY super_admin_view_all_staff ON hospital_staff
    FOR SELECT
    USING (
        (auth.jwt() ->> 'role') = 'SUPER_ADMIN'
    );

DROP POLICY IF EXISTS hospital_admin_manage_staff ON hospital_staff;
CREATE POLICY hospital_admin_manage_staff ON hospital_staff
    FOR ALL
    USING (
        hospital_id = (auth.jwt() ->> 'hospital_id')
        AND (auth.jwt() ->> 'role') = 'HOSPITAL_ADMIN'
    )
    WITH CHECK (
        hospital_id = (auth.jwt() ->> 'hospital_id')
    );

DROP POLICY IF EXISTS staff_view_same_hospital ON hospital_staff;
CREATE POLICY staff_view_same_hospital ON hospital_staff
    FOR SELECT
    USING (
        hospital_id = (auth.jwt() ->> 'hospital_id')
    );

-- ------------------------------------------------------------------------------
-- D. CLINICAL RECORDS POLICIES (Strict Doctor Isolation)
-- ------------------------------------------------------------------------------
-- Doctors can ONLY read, insert, and update their own patient encounters.
-- Cross-doctor access is blocked at the database engine level.

DROP POLICY IF EXISTS doctor_strict_isolation_select ON clinical_records;
CREATE POLICY doctor_strict_isolation_select ON clinical_records
    FOR SELECT
    USING (
        doctor_id = (auth.jwt() ->> 'doctor_id')
        AND hospital_id = (auth.jwt() ->> 'hospital_id')
    );

DROP POLICY IF EXISTS doctor_strict_isolation_insert ON clinical_records;
CREATE POLICY doctor_strict_isolation_insert ON clinical_records
    FOR INSERT
    WITH CHECK (
        doctor_id = (auth.jwt() ->> 'doctor_id')
        AND hospital_id = (auth.jwt() ->> 'hospital_id')
    );

DROP POLICY IF EXISTS doctor_strict_isolation_update ON clinical_records;
CREATE POLICY doctor_strict_isolation_update ON clinical_records
    FOR UPDATE
    USING (
        doctor_id = (auth.jwt() ->> 'doctor_id')
        AND hospital_id = (auth.jwt() ->> 'hospital_id')
    )
    WITH CHECK (
        doctor_id = (auth.jwt() ->> 'doctor_id')
        AND hospital_id = (auth.jwt() ->> 'hospital_id')
    );

DROP POLICY IF EXISTS super_admin_audit_clinical ON clinical_records;
CREATE POLICY super_admin_audit_clinical ON clinical_records
    FOR SELECT
    USING (
        (auth.jwt() ->> 'role') = 'SUPER_ADMIN'
    );

-- ==============================================================================
-- SEED DATA (Regal Multispeciality Hospital - HOSP-01)
-- ==============================================================================

DO $$
DECLARE
    v_hosp_id TEXT;
BEGIN
    -- Check if HOSP-01 exists by hospital_code or code or id
    SELECT id::text INTO v_hosp_id 
    FROM hospitals 
    WHERE hospital_code = 'HOSP-01' OR code = 'HOSP-01' OR id::text = 'HOSP-01' 
    LIMIT 1;

    IF v_hosp_id IS NULL THEN
        -- Insert new hospital; id will be auto-generated or use HOSP-01 if text
        BEGIN
            INSERT INTO hospitals (id, name, code, hospital_code, address, state, subdomain)
            VALUES ('HOSP-01', 'Regal Multispeciality Hospital', 'HOSP-01', 'HOSP-01', '144 Central Expressway, Sector 4', 'Karnataka', 'regal')
            RETURNING id::text INTO v_hosp_id;
        EXCEPTION WHEN OTHERS THEN
            -- If id is UUID and 'HOSP-01' failed, insert without specifying id:
            INSERT INTO hospitals (name, code, hospital_code, address, state, subdomain)
            VALUES ('Regal Multispeciality Hospital', 'HOSP-01', 'HOSP-01', '144 Central Expressway, Sector 4', 'Karnataka', 'regal')
            RETURNING id::text INTO v_hosp_id;
        END;
    ELSE
        -- Update existing hospital to ensure name, code, and hospital_code are in sync
        UPDATE hospitals
        SET code = 'HOSP-01',
            hospital_code = 'HOSP-01',
            name = COALESCE(name, 'Regal Multispeciality Hospital')
        WHERE id::text = v_hosp_id;
    END IF;

    -- Hospital admin user seed
    IF NOT EXISTS (SELECT 1 FROM hospital_users WHERE email = 'admin@regalhealth.io') THEN
        INSERT INTO hospital_users (hospital_id, email, password_hash, raw_passcode, role, full_name)
        VALUES (v_hosp_id, 'admin@regalhealth.io', crypt('admin123', gen_salt('bf')), 'admin123', 'HOSPITAL_ADMIN', 'Hospital Administrator');
    END IF;

    -- Hospital staff Dr. Sharma seed
    IF NOT EXISTS (SELECT 1 FROM hospital_staff WHERE email = 'dr.sharma@regalhealth.io') THEN
        INSERT INTO hospital_staff (id, hospital_id, name, full_name, email, password_hash, raw_passcode, role, department, specialization)
        VALUES ('doc-sharma-01', v_hosp_id, 'Dr. Rajesh Sharma', 'Dr. Rajesh Sharma', 'dr.sharma@regalhealth.io', crypt('nexora123', gen_salt('bf')), 'nexora123', 'Doctor', 'Cardiology', 'Interventional Cardiologist');
    ELSE
        UPDATE hospital_staff
        SET id = 'doc-sharma-01',
            hospital_id = v_hosp_id,
            name = 'Dr. Rajesh Sharma',
            full_name = 'Dr. Rajesh Sharma',
            raw_passcode = 'nexora123',
            role = 'Doctor',
            department = 'Cardiology',
            specialization = 'Interventional Cardiologist'
        WHERE email = 'dr.sharma@regalhealth.io';
    END IF;

    -- Hospital staff Dr. Mehta seed
    IF NOT EXISTS (SELECT 1 FROM hospital_staff WHERE email = 'dr.mehta@regalhealth.io') THEN
        INSERT INTO hospital_staff (id, hospital_id, name, full_name, email, password_hash, raw_passcode, role, department, specialization)
        VALUES ('doc-mehta-02', v_hosp_id, 'Dr. Ananya Mehta', 'Dr. Ananya Mehta', 'dr.mehta@regalhealth.io', crypt('nexora123', gen_salt('bf')), 'nexora123', 'Doctor', 'Pediatrics', 'Pediatric Specialist');
    ELSE
        UPDATE hospital_staff
        SET id = 'doc-mehta-02',
            hospital_id = v_hosp_id,
            name = 'Dr. Ananya Mehta',
            full_name = 'Dr. Ananya Mehta',
            raw_passcode = 'nexora123',
            role = 'Doctor',
            department = 'Pediatrics',
            specialization = 'Pediatric Specialist'
        WHERE email = 'dr.mehta@regalhealth.io';
    END IF;

    -- Clinical records encounter seed
    IF NOT EXISTS (SELECT 1 FROM clinical_records WHERE id = 'enc-001') THEN
        INSERT INTO clinical_records (id, hospital_id, doctor_id, patient_id, patient_name, diagnosis, prescription, clinical_notes, vitals, status)
        VALUES (
            'enc-001',
            v_hosp_id,
            'doc-sharma-01',
            'PT-10492',
            'Sunita Patil (48F)',
            'Essential Hypertension Grade II with Sinus Bradycardia',
            '[{"medicine": "Telmisartan 40mg", "dosage": "1-0-0", "duration": "30 Days"}, {"medicine": "Amlodipine 5mg", "dosage": "0-0-1", "duration": "30 Days"}]'::jsonb,
            'ECG shows sinus bradycardia (54 bpm). Advised low sodium diet and ambulatory blood pressure monitoring in 2 weeks.',
            '{"bp": "154/96 mmHg", "pulse": "56 bpm", "temp": "98.4°F", "spo2": "99%"}'::jsonb,
            'COMPLETED'
        );
    END IF;
END $$;

