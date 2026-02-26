import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FleetCare Connect',
  description: 'B2B SaaS platform voor LEV vloot aftersales en onderhoud',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl">
      <body className="bg-neutral-100 font-sans text-neutral-900">
        {children}
      </body>
    </html>
  );
}
