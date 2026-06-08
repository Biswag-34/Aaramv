import type { ReactNode } from 'react';
import { ExitIntentModal } from '@/components/forms/exit-intent-modal';
import { FloatingLeadActions } from '@/components/forms/floating-lead-actions';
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
      <FloatingLeadActions />
      <ExitIntentModal />
      <Footer />
    </>
  );
}
