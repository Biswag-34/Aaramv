'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { siteConfig } from '@/config/site';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/listings', label: 'Listings' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-white/10 bg-estate-ink/88 text-white shadow-[0_18px_55px_rgba(8,17,31,0.2)] backdrop-blur-xl"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <Container>
        <div className="flex min-h-20 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3" aria-label={`${siteConfig.name} home`}>
            <span className="grid size-11 place-items-center rounded-full border border-estate-gold/35 bg-white/10 text-estate-gold">
              <Building2 size={20} aria-hidden="true" />
            </span>
            <span>
              <span className="block font-display text-2xl font-semibold leading-none">{siteConfig.name}</span>
              <span className="mt-1 block text-[0.65rem] font-bold uppercase tracking-[0.25em] text-white/55">
                Estates Advisory
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] p-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-white/75 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 px-4 text-sm font-semibold text-white/80 transition hover:border-estate-gold/50 hover:text-white"
            >
              <Phone size={16} aria-hidden="true" />
              {siteConfig.phone}
            </a>
            <ButtonLink href="/contact" variant="primary">
              Enquire now
            </ButtonLink>
          </div>

          <button
            className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white lg:hidden"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>

        {open ? (
          <motion.div
            className="border-t border-white/10 py-4 lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav className="grid gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl px-4 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <ButtonLink href="/contact" variant="primary" className="mt-2 w-full">
                Enquire now
              </ButtonLink>
            </nav>
          </motion.div>
        ) : null}
      </Container>
    </motion.header>
  );
}
