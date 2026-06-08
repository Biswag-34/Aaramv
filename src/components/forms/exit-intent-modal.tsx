'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { LeadForm } from '@/components/forms/lead-form';

const exitIntentKey = 'aaramv:exit-intent-dismissed';

export function ExitIntentModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem(exitIntentKey)) {
      return;
    }

    const timeout = window.setTimeout(() => setOpen(true), 45000);

    function handleMouseLeave(event: MouseEvent) {
      if (event.clientY <= 0) {
        setOpen(true);
      }
    }

    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  function dismiss() {
    window.sessionStorage.setItem(exitIntentKey, 'true');
    setOpen(false);
  }

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[95] grid place-items-center bg-estate-ink/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <div className="relative w-full max-w-2xl">
        <button
          type="button"
          className="absolute -right-2 -top-2 z-10 grid size-10 place-items-center rounded-full bg-estate-ink text-white shadow-premium"
          aria-label="Close exit-intent form"
          onClick={dismiss}
        >
          <X size={18} aria-hidden="true" />
        </button>
        <LeadForm
          sourcePage="exit-intent"
          ctaType="exit-intent-placeholder"
          title="Before you leave, tell us what you are looking for"
          defaultMessage="I want help shortlisting verified properties."
          onSuccess={dismiss}
        />
      </div>
    </div>
  );
}
