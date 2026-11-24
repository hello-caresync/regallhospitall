const APPS = [
  {
    name: 'doctor',
    pkg: '@nexora/doctor',
    port: 3001,
    title: 'Nexora Doctor',
    description: 'Clinical EMR & schedules',
    heading: 'Clinical EMR Portal',
    subtitle: 'Doctor App · Phase 1',
    badge: 'EMR v1.0',
  },
  {
    name: 'patient',
    pkg: '@nexora/patient',
    port: 3002,
    title: 'Nexora Patient',
    description: 'Consumer portal — bookings & reports',
    heading: 'Patient Portal',
    subtitle: 'Patient App · Phase 1',
    badge: 'PORTAL v1.0',
  },
  {
    name: 'vendor',
    pkg: '@nexora/vendor',
    port: 3003,
    title: 'Nexora Vendor',
    description: 'B2B SCM — RFQs & deliveries',
    heading: 'Vendor SCM Gateway',
    subtitle: 'Vendor App · Phase 1',
    badge: 'B2B v1.0',
  },
  {
    name: 'manager',
    pkg: '@nexora/manager',
    port: 3004,
    title: 'Nexora Manager',
    description: 'Executive BI & approvals dashboard',
    heading: 'Executive Command Center',
    subtitle: 'Manager App · Phase 1',
    badge: 'BI v1.0',
  },
];

module.exports = { APPS };
