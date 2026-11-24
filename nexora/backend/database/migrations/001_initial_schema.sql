-- Nexora ERP · Phase 1 Foundation
-- 001_initial_schema.sql

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Audit logs (immutable append-only)
CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  tenant_id TEXT NOT NULL,
  source_app TEXT NOT NULL CHECK (source_app IN ('hospital', 'doctor', 'patient', 'vendor', 'manager')),
  component TEXT NOT NULL,
  action TEXT NOT NULL,
  impact_value NUMERIC(14, 2) DEFAULT 0,
  payload JSONB NOT NULL DEFAULT '{}',
  immutable_hash TEXT NOT NULL,
  correlation_id TEXT NOT NULL,
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_tenant ON audit_logs (tenant_id, recorded_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_correlation ON audit_logs (correlation_id);

-- Inventory ledger
CREATE TABLE IF NOT EXISTS inventory_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku TEXT NOT NULL,
  batch TEXT NOT NULL,
  quantity_change NUMERIC NOT NULL,
  triggering_module TEXT NOT NULL,
  reference_id TEXT,
  tenant_id TEXT NOT NULL,
  correlation_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inventory_ledger_sku ON inventory_ledger (tenant_id, sku, batch);

-- Invoices & payments
CREATE TABLE IF NOT EXISTS invoices (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  source_type TEXT NOT NULL,
  source_id TEXT NOT NULL,
  grand_total NUMERIC(14, 2) NOT NULL,
  currency TEXT NOT NULL DEFAULT 'INR',
  correlation_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS payments (
  id TEXT PRIMARY KEY,
  invoice_id TEXT REFERENCES invoices(id),
  amount NUMERIC(14, 2) NOT NULL,
  method TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('captured', 'failed', 'pending')),
  tenant_id TEXT NOT NULL,
  correlation_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tax & service master (settings module)
CREATE TABLE IF NOT EXISTS tax_structures (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  name TEXT NOT NULL,
  rate_percent NUMERIC(5, 2) NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS services (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  name TEXT NOT NULL,
  department TEXT NOT NULL,
  base_fee NUMERIC(14, 2) NOT NULL,
  tax_structure_id TEXT REFERENCES tax_structures(id)
);
