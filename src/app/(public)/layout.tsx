import type { ReactNode } from 'react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { CBOUFooter } from '@/components/layout/CBOUFooter';

interface PublicLayoutProps {
  children: ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <>
      <SiteHeader />
      {children}
      <CBOUFooter />
    </>
  );
}
