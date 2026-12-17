import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';

import { LOCALES, isLocale } from '@/content';
import { SITE_URL } from '@/lib/urls';
import { Analytics } from '@/components/Analytics/Analytics';
import { fontVariables } from '@/styles/fonts';

import '@/styles/globals.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0c1018' },
  ],
};

export default async function LocaleLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} className={fontVariables}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
