-- Dev seed roles (run after creating auth users with matching UUIDs in Supabase dashboard)
-- Replace UUIDs with real auth.users ids in your project.

-- Example: UPDATE public.profiles SET role = 'doctor', permissions = ARRAY['read:emr','write:prescriptions'] WHERE email = 'doctor@nexora.health';

INSERT INTO public.profiles (id, email, display_name, role, permissions, tenant_id)
VALUES
  (
    '00000000-0000-4000-8000-000000000001',
    'admin@nexora.health',
    'Hospital Admin',
    'hospital',
    ARRAY['read:emr', 'write:prescriptions', 'override:invoices', 'manage:inventory', 'approve:po', 'access:audit'],
    'tenant-nexora-001'
  ),
  (
    '00000000-0000-4000-8000-000000000002',
    'doctor@nexora.health',
    'Dr. Arjun Mehta',
    'doctor',
    ARRAY['read:emr', 'write:prescriptions', 'read:appointments'],
    'tenant-nexora-001'
  ),
  (
    '00000000-0000-4000-8000-000000000003',
    'patient@nexora.health',
    'Patient Portal User',
    'patient',
    ARRAY['read:own_records', 'book:appointments'],
    'tenant-nexora-001'
  ),
  (
    '00000000-0000-4000-8000-000000000004',
    'vendor@nexora.health',
    'Vendor Partner',
    'vendor',
    ARRAY['read:po', 'submit:delivery', 'manage:catalog'],
    'tenant-nexora-001'
  ),
  (
    '00000000-0000-4000-8000-000000000005',
    'manager@nexora.health',
    'Executive Manager',
    'manager',
    ARRAY['access:audit', 'read:reports', 'approve:finance'],
    'tenant-nexora-001'
  )
ON CONFLICT (id) DO UPDATE SET
  role = EXCLUDED.role,
  permissions = EXCLUDED.permissions,
  display_name = EXCLUDED.display_name;
