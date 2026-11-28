import type { Metadata, Viewport } from 'next';

import Footer from '@/components/footer';
import Header from '@/components/header';
import Main from '@/components/main';
import ServiceWorkerRegister from '@/components/service-worker-register';

import { Providers } from './providers';

import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Healthy Fox',
    template: '%s — Healthy Fox',
  },
  description:
    'Тарелка по правилу Гарварда, трекер воды, дневник питания, ' +
    'здоровые рецепты и база знаний.',
  applicationName: 'Healthy Fox',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'Healthy Fox',
    statusBarStyle: 'default',
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0e1913',
};

// Runs before first paint, so a saved theme never flashes the wrong colors.
const themeScript = [
  '(function(){try{',
  "var r=document.documentElement,t=localStorage.getItem('theme');",
  "r.dataset.theme=t==='light'?'light':'dark';",
  'var m=document.querySelector(\'meta[name="theme-color"]\');',
  "if(m){m.setAttribute('content',",
  "r.dataset.theme==='dark'?'#0e1913':'#f6eedd');}",
  '}catch(e){}})();',
].join('');

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href={
            'https://fonts.googleapis.com/css2?' +
            'family=Comfortaa:wght@300..700' +
            '&family=Roboto:wght@400;500;700' +
            '&subset=latin,cyrillic' +
            '&display=swap'
          }
        />
      </head>
      <body>
        <Providers>
          <Header />
          <Main>{children}</Main>
          <Footer />
        </Providers>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
