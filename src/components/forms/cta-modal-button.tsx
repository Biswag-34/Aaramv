'use client';

import { useState, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LeadForm } from '@/components/forms/lead-form';

type CtaModalButtonProps = {
  buttonLabel: string;
  modalTitle: string;
  sourcePage: string;
  ctaType: string;
  defaultMessage?: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'light';
  className?: string;
  icon?: ReactNode;
  redirectTo?: string;
  ariaLabel?: string;
};

export function CtaModalButton({
  buttonLabel,
  modalTitle,
  sourcePage,
  ctaType,
  defaultMessage = '',
  variant = 'primary',
  className = '',
  icon,
  redirectTo,
  ariaLabel,
}: CtaModalButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button type="button" variant={variant} className={className} aria-label={ariaLabel} onClick={() => setOpen(true)}>
        {icon}
        {buttonLabel}
      </Button>
      {open ? (
        <div className="fixed inset-0 z-[90] grid place-items-center bg-estate-ink/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="relative w-full max-w-2xl">
            <button
              type="button"
              className="absolute -right-2 -top-2 z-10 grid size-10 place-items-center rounded-full bg-estate-ink text-white shadow-premium"
              aria-label="Close enquiry form"
              onClick={() => setOpen(false)}
            >
              <X size={18} aria-hidden="true" />
            </button>
            <LeadForm
              sourcePage={sourcePage}
              ctaType={ctaType}
              title={modalTitle}
              defaultMessage={defaultMessage}
              redirectTo={redirectTo}
              onSuccess={() => window.setTimeout(() => setOpen(false), 900)}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
