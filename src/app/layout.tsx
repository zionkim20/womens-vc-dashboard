import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'WCorp Funding Tracker — UK VC Investment in Female-Founded Teams',
  description:
    'Tracking venture capital investment into all-female-founded teams in the UK. Only 2% of VC funding goes to women — we are tracking the path to 3%.',
  openGraph: {
    title: 'WCorp Funding Tracker',
    description:
      'Only 2p of every £1 of UK VC goes to all-female-founded teams. Track progress in real-time.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
