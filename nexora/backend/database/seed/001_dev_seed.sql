-- Seed tax structures for development tenants
INSERT INTO tax_structures (id, tenant_id, name, rate_percent, active) VALUES
  ('tax-gst-5', 'tenant-nexora-001', 'GST @ 5%', 5, true),
  ('tax-gst-12', 'tenant-nexora-001', 'GST @ 12%', 12, true),
  ('tax-gst-18', 'tenant-nexora-001', 'GST @ 18%', 18, true),
  ('tax-exempt', 'tenant-nexora-001', 'Tax Exempt', 0, true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO services (id, tenant_id, name, department, base_fee, tax_structure_id) VALUES
  ('svc-opd', 'tenant-nexora-001', 'General OPD Consultation', 'General Medicine', 800, 'tax-gst-5'),
  ('svc-cbc', 'tenant-nexora-001', 'Complete Blood Count', 'Laboratory', 450, 'tax-gst-12')
ON CONFLICT (id) DO NOTHING;
