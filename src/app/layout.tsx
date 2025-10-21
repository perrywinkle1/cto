import './globals.css';
import type { Metadata } from 'next';
import AccessibleShell from '@/components/layout/AccessibleShell';

export async function generateMetadata(): Promise<Metadata> {
  const appName = process.env.NEXT_PUBLIC_APP_NAME || 'Accessible App';
  return {
    title: {
      default: appName,
      template: `%s | ${appName}`,
    },
    description: 'Accessible Next.js 14 starter with Tailwind CSS and Vercel config.',
    applicationName: appName,
    metadataBase: new URL('https://example.com'),
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { href: '/', label: 'Home' },
  ];

  return (
    <html lang="en">
      <body className="hc-theme">
        <AccessibleShell brand={process.env.NEXT_PUBLIC_APP_NAME || 'Accessible App'} navItems={navItems}>
          {children}
        </AccessibleShell>
      </body>
    </html>
  );
}
