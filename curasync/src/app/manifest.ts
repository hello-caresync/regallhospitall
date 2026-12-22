import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Regal Hospital — CareSync HMS',
    short_name: 'Regal HMS',
    description:
      'Unified Hospital Management System for administrators, doctors, patients, and supply vendors.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f1f5f9',
    theme_color: '#0e7490',
    icons: [
      {
        src: '/logo_of_regal-removebg-preview.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/logo_of_regal-removebg-preview.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
