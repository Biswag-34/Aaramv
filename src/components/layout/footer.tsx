import Link from 'next/link';
import { Building2, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { siteConfig } from '@/config/site';

const quickLinks = [
  { href: '/listings', label: 'Listings' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms-and-conditions', label: 'Terms and Conditions' },
];

const categories = ['Apartments', 'Villas', 'Plots', 'Commercial', 'New Launch', 'Ready to Move'];

export function Footer() {
  return (
    <footer className="bg-[#050b14] py-14 text-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3" aria-label={`${siteConfig.name} home`}>
              <span className="grid size-11 place-items-center rounded-full border border-estate-gold/35 bg-white/10 text-estate-gold">
                <Building2 size={20} aria-hidden="true" />
              </span>
              <span className="font-display text-2xl font-semibold">{siteConfig.name}</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">{siteConfig.description}</p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://instagram.com"
                className="grid size-10 place-items-center rounded-full border border-white/10 text-white/70 transition hover:border-estate-gold/50 hover:text-estate-gold"
                aria-label="Instagram"
              >
                <Instagram size={17} aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com"
                className="grid size-10 place-items-center rounded-full border border-white/10 text-white/70 transition hover:border-estate-gold/50 hover:text-estate-gold"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.24em] text-estate-gold">Quick links</h3>
            <ul className="mt-5 grid gap-3 text-sm text-white/65">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.24em] text-estate-gold">Property types</h3>
            <ul className="mt-5 grid gap-3 text-sm text-white/65">
              {categories.map((category) => (
                <li key={category}>{category}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.24em] text-estate-gold">Contact</h3>
            <div className="mt-5 grid gap-4 text-sm text-white/65">
              <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="flex gap-3 transition hover:text-white">
                <Phone size={17} aria-hidden="true" />
                {siteConfig.phone}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="flex gap-3 transition hover:text-white">
                <Mail size={17} aria-hidden="true" />
                {siteConfig.email}
              </a>
              <p className="flex gap-3">
                <MapPin size={17} aria-hidden="true" />
                Bengaluru, Karnataka, India
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs leading-6 text-white/45">
          <p>
            Copyright {new Date().getFullYear()} {siteConfig.name}. Property details, prices, and
            availability are subject to verification.
          </p>
        </div>
      </Container>
    </footer>
  );
}
