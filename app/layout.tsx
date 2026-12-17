import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/tiro-devanagari-hindi/400.css';
import '@fontsource/mukta/400.css';
import '@fontsource/mukta/600.css';
import './globals.css';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { SITE } from '@/lib/site';

const description =
  'Live Shyam Baba kirtan, Mata Rani ki chowki and jagran, Sai sandhya, Rani Sati Dadi kirtan, bhajan clubbing, Sufi nights and bhajan concerts, sung by Mayank.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Live bhajan, kirtan and jagran`, template: `%s | ${SITE.name}` },
  description,
  openGraph: { type: 'website', siteName: SITE.name, title: SITE.name, description, locale: 'en_IN' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#5e0f1f' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
