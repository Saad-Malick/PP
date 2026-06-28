import type { Metadata } from 'next';
import { Outfit, Inter, Space_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const displayFont = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
});

const bodyFont = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-body',
});

const monoFont = Space_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Saad | Creative Strategist & Copywriter',
  description:
    'Portfolio of Saad, Creative Strategist and Copywriter. Specializing in gaming, anime, and creator-economy brands with psychology-driven copy and content systems.',
  openGraph: {
    title: 'Saad | Creative Strategist & Copywriter',
    description:
      'Portfolio of Saad, Creative Strategist and Copywriter. Specializing in gaming, anime, and creator-economy brands.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Saad | Creative Strategist & Copywriter',
    description:
      'Portfolio of Saad, Creative Strategist and Copywriter. Specializing in gaming, anime, and creator-economy brands.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
      <body>
        <div className="noise-overlay" />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
