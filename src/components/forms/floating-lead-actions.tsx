'use client';

import Link from 'next/link';
import { CalendarDays, MessageCircle } from 'lucide-react';
import { CtaModalButton } from '@/components/forms/cta-modal-button';
import { siteConfig } from '@/config/site';

export function FloatingLeadActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 grid gap-3">
      <a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        className="grid size-12 place-items-center rounded-full bg-[#1f9d55] text-white shadow-premium"
        aria-label="WhatsApp contact"
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={21} aria-hidden="true" />
      </a>
      <CtaModalButton
        buttonLabel=""
        modalTitle="Request a callback"
        sourcePage="floating-callback"
        ctaType="floating-callback"
        defaultMessage="I would like a callback from Aaramv."
        className="size-12 rounded-full p-0"
        icon={<CalendarDays size={21} aria-hidden="true" />}
        ariaLabel="Request callback"
      />
      <Link href="/contact" className="sr-only">
        Contact Aaramv
      </Link>
    </div>
  );
}
