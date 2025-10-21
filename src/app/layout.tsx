import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Next.js 14 A11y Tailwind Starter',
    template: '%s | Next.js 14 A11y Tailwind Starter',
  },
  description: 'Accessible Next.js 14 starter with Tailwind CSS and Vercel config.',
  applicationName: 'Next14 A11y Tailwind',
  metadataBase: new URL('https://example.com'),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <header role="banner" className="sr-only">
          {/* Placeholder for future header */}
        </header>
        <main id="main-content" role="main" className="min-h-screen">
          {children}
        </main>
        <footer role="contentinfo" className="sr-only">
          {/* Placeholder for future footer */}
        </footer>
      </body>
    </html>
  );
}
