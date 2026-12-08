import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://temesgen-melaku.vercel.app'),
  title: 'Temesgen Melaku (0xTeme) — Cybersecurity & Systems',
  description:
    'Cybersecurity undergraduate at Bahir Dar University building security tooling, Linux systems, and interactive web software.',
  openGraph: {
    title: 'Temesgen Melaku (0xTeme) — Cybersecurity & Systems',
    description:
      'Cybersecurity undergraduate at Bahir Dar University building security tooling, Linux systems, and interactive web software.',
    url: 'https://temesgen-melaku.vercel.app',
    siteName: '0xTeme',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Temesgen Melaku (0xTeme)',
    description:
      'Cybersecurity student & systems builder — threat detection, Linux, and interactive web engineering.',
  },
  other: {
    'darkreader-lock': '',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-palette="everforest"
      data-mode="dark"
      suppressHydrationWarning
      className="scroll-smooth"
    >
      <body className="antialiased min-h-screen selection:bg-[var(--accent)] selection:text-[var(--bg)]">
        <div className="fixed inset-0 bg-subtle-grid pointer-events-none z-0" />
        {children}
      </body>
    </html>
  );
}
