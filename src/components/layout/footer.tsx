import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Compass, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { siteConfig } from '@/config/site';

const footerLinks = [
  { href: '/listings', label: 'Properties' },
  { href: '/about', label: 'Advisory' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy-policy', label: 'Privacy' },
  { href: '/terms-and-conditions', label: 'Terms' },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-estate-ink text-white">
      <div className="footer-aurora absolute -left-24 top-4 -z-10 h-72 w-72 rounded-full bg-estate-bronze/28 blur-3xl" />
      <div className="footer-aurora absolute -right-24 bottom-6 -z-10 h-80 w-80 rounded-full bg-estate-copper/22 blur-3xl [animation-delay:1.8s]" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_15%_20%,rgba(217,244,255,0.14),transparent_28%),radial-gradient(circle_at_82%_18%,rgba(247,199,95,0.16),transparent_26%),linear-gradient(135deg,#06233A_0%,#083754_58%,#0B4D5F_100%)]" />
      <Container>
        <div className="grid gap-8 py-10 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label={`${siteConfig.name} home`}>
              <span className="grid h-12 w-[5.7rem] place-items-center rounded-[1rem] border border-estate-bronze/20 bg-white">
                <Image
                  src="/brand/ar-bangalore-logo.png"
                  alt=""
                  width={104}
                  height={76}
                  className="h-[88%] w-[88%] object-contain"
                />
              </span>
              <span>
                <span className="block font-display text-3xl font-semibold leading-none">{siteConfig.name}</span>
                <span className="mt-1 block text-[0.65rem] font-bold uppercase tracking-[0.28em] text-estate-gold/80">
                  Trusted Homes. Transparent Choices.
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-2xl font-display text-3xl font-semibold leading-tight text-white sm:text-5xl">
              Bangalore property guidance that feels clear, local, and genuinely useful.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {footerLinks.slice(0, 3).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-white/12 bg-white/[0.07] px-4 py-2 text-xs font-bold text-white/74 backdrop-blur transition hover:-translate-y-0.5 hover:border-estate-gold/60 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[1.8rem] border border-white/12 bg-white/[0.08] p-4 shadow-[0_28px_90px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:p-5">
            <div className="absolute -right-10 -top-10 size-32 rounded-full bg-estate-gold/20 blur-2xl" />
            <div className="relative">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-estate-gold">
                <Compass size={14} aria-hidden="true" />
                Talk to Aaramv
              </p>
              <div className="mt-5 grid gap-3 text-sm text-white/76">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 rounded-2xl bg-white/[0.06] p-3 transition hover:bg-white/[0.1] hover:text-white">
                  <Phone size={16} aria-hidden="true" />
                  {siteConfig.phone}
                </a>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 rounded-2xl bg-white/[0.06] p-3 transition hover:bg-white/[0.1] hover:text-white">
                  <Mail size={16} aria-hidden="true" />
                  {siteConfig.email}
                </a>
                <p className="flex items-center gap-3 rounded-2xl bg-white/[0.06] p-3">
                  <MapPin size={16} aria-hidden="true" />
                  Bengaluru, Karnataka
                </p>
              </div>
              <Link
                href="/contact?cta=footer-consultation"
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-estate-gold px-5 text-sm font-bold text-estate-ink shadow-glow transition hover:-translate-y-0.5"
              >
                <MessageCircle size={16} aria-hidden="true" />
                Request consultation
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-5 text-xs text-white/48 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} {siteConfig.name}. Details subject to verification.</p>
          <nav className="flex flex-wrap gap-x-4 gap-y-2">
            {footerLinks.slice(3).map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-estate-gold">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
