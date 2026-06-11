'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle, Phone, Search } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function MobileLeadDock() {
  const pathname = usePathname();

  if (pathname === '/thank-you') {
    return null;
  }

  const contactHref = `/contact?source=${encodeURIComponent(pathname)}&cta=mobile-dock-shortlist`;
  const whatsappText = encodeURIComponent(`Hi Aaramv, I am viewing ${pathname} and want help shortlisting properties.`);

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-estate-ink/10 bg-white/95 px-3 py-2 shadow-[0_-18px_50px_rgba(8,17,31,0.14)] backdrop-blur lg:hidden"
      aria-label="Quick property help"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <Link
          href={contactHref}
          className="grid min-h-12 place-items-center rounded-2xl bg-estate-ink px-2 text-center text-xs font-bold text-white"
        >
          <Search size={17} aria-hidden="true" />
          Shortlist
        </Link>
        <a
          href={`https://wa.me/${siteConfig.whatsapp}?text=${whatsappText}`}
          className="grid min-h-12 place-items-center rounded-2xl bg-[#1f9d55] px-2 text-center text-xs font-bold text-white"
        >
          <MessageCircle size={17} aria-hidden="true" />
          WhatsApp
        </a>
        <a
          href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
          className="grid min-h-12 place-items-center rounded-2xl border border-estate-ink/10 bg-estate-ivory px-2 text-center text-xs font-bold text-estate-ink"
        >
          <Phone size={17} aria-hidden="true" />
          Call CP
        </a>
      </div>
    </nav>
  );
}
