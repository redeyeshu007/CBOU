import type { ReactNode } from 'react';
import { Poppins } from 'next/font/google';
import type { Metadata } from 'next';
import { Preloader } from '@/components/common/Preloader';
import { defaultMetadata } from '@/config/seo.config';
import { ThemeProvider } from '@/providers/ThemeProvider';
import '@/styles/globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-poppins',
});

export const metadata: Metadata = defaultMetadata;

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Preloader />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
