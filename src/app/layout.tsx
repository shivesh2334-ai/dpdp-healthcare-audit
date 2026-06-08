import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DPDP Healthcare Compliance Auditor | EMC Digitals',
  description:
    'Monitor, audit, and certify your healthcare platform against the Digital Personal Data Protection Act 2023 & Rules 2025.',
  keywords: ['DPDP', 'DPDPA', 'healthcare', 'compliance', 'India', 'data protection', 'audit'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "'DM Sans', sans-serif" }}>{children}</body>
    </html>
  );
}
