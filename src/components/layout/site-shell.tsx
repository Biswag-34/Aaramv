import type { ReactNode } from 'react';
import { MobileLeadDock } from '@/components/forms/mobile-lead-dock';
import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <>
      <Navbar />
      {children}
      <MobileLeadDock />
      <Footer />
    </>
  );
}
