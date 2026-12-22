import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { REGAL_HMS_DESCRIPTION } from "@/lib/regal/brand";
import { AppProviders } from "./providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://regallhospitall.pages.dev";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#0e7490",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Regal Hospital — CareSync HMS",
    template: "%s · Regal Hospital",
  },
  description: REGAL_HMS_DESCRIPTION,
  applicationName: "Regal Hospital HMS",
  keywords: [
    "Regal Hospital",
    "CareSync HMS",
    "Hospital Management System",
    "Patient Portal",
    "Doctor Portal",
    "OPD Queue",
    "IPD Bed Management",
    "Pharmacy Supply Chain",
    "Vendor Portal",
    "Bengaluru Hospital",
  ],
  authors: [{ name: "Regal Multispeciality Hospital" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Regal Hospital HMS",
    title: "Regal Hospital — CareSync HMS",
    description: REGAL_HMS_DESCRIPTION,
    images: [{ url: "/logo_of_regal-removebg-preview.png", width: 512, height: 512, alt: "Regal Hospital" }],
  },
  twitter: {
    card: "summary",
    title: "Regal Hospital — CareSync HMS",
    description: REGAL_HMS_DESCRIPTION,
    images: ["/logo_of_regal-removebg-preview.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/logo_of_regal-removebg-preview.png", type: "image/png" }],
    apple: "/logo_of_regal-removebg-preview.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
