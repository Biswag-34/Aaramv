'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Menu, Phone, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { siteConfig } from '@/config/site';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/listings', label: 'Properties' },
  { href: '/about', label: 'Advisory' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-estate-bronze/16 bg-estate-pearl/92 text-estate-ink shadow-[0_12px_42px_rgba(6,35,58,0.08)] backdrop-blur-xl"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Container>
        <div className="flex min-h-[4.25rem] items-center justify-between gap-3 sm:min-h-[4.8rem]">
          <Link href="/" className="flex items-center gap-2.5" aria-label={`${siteConfig.name} home`}>
            <span className="grid h-11 w-[5.2rem] place-items-center rounded-[0.9rem] border border-estate-bronze/18 bg-white shadow-[0_10px_30px_rgba(6,35,58,0.12)] sm:h-12 sm:w-[5.7rem]">
              <Image
                src="/brand/ar-bangalore-logo.png"
                alt=""
                width={104}
                height={76}
                className="h-[88%] w-[88%] object-contain"
                priority
              />
            </span>
            <span>
              <span className="block font-display text-[1.62rem] font-semibold leading-none tracking-[-0.02em] sm:text-3xl">
                {siteConfig.name}
              </span>
              <span className="mt-0.5 hidden text-[0.62rem] font-extrabold uppercase tracking-[0.26em] text-estate-bronze sm:block">
                Realty Advisory
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-estate-gold/20 bg-white/65 p-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-bold text-estate-slate transition hover:bg-estate-ink hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-estate-gold/25 bg-white/60 px-4 text-sm font-bold text-estate-ink transition hover:border-estate-gold hover:bg-white"
            >
              <Phone size={16} aria-hidden="true" />
              {siteConfig.phone}
            </a>
            <ButtonLink href="/contact?cta=header-shortlist" variant="primary">
              <ShieldCheck size={16} aria-hidden="true" />
              Get shortlist
            </ButtonLink>
          </div>

          <button
            className="grid size-10 place-items-center rounded-full border border-estate-gold/25 bg-white/70 text-estate-ink lg:hidden"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>

        {open ? (
          <motion.div
            className="border-t border-estate-gold/15 py-3 lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
            <nav className="grid gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl px-3 py-2.5 text-sm font-bold text-estate-ink transition hover:bg-estate-mist"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-estate-gold/25 bg-white px-3 text-xs font-bold text-estate-ink"
                >
                  <Phone size={15} aria-hidden="true" />
                  Call
                </a>
                <ButtonLink href="/contact?cta=mobile-menu" variant="primary" className="min-h-10 px-3 text-xs">
                  Shortlist
                </ButtonLink>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </Container>
    </motion.header>
  );
}
