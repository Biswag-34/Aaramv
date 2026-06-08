import { BarChart3, Compass, Handshake, ShieldCheck } from 'lucide-react';
import { JsonLd } from '@/components/seo/json-ld';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { CtaBand } from '@/components/sections/cta-band';
import { breadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'About Aaramv',
  description: 'Learn about Aaramv, a premium Indian real estate discovery and advisory platform.',
  path: '/about',
  keywords: ['real estate advisory India', 'Aaramv about', 'property advisory platform'],
});

const values = [
  { icon: ShieldCheck, title: 'Verification first', copy: 'Every recommendation should begin with cleaner property information.' },
  { icon: Compass, title: 'Local intelligence', copy: 'Micro-market context matters as much as project brochures.' },
  { icon: Handshake, title: 'Advisory over pressure', copy: 'The platform should guide users toward better decisions, not louder calls.' },
];

const timeline = [
  ['2026', 'Aaramv begins with a premium discovery experience for serious property decisions.'],
  ['Now', 'Curated inventory, enquiry flows, search suggestions, and advisory-led lead capture.'],
  ['Next', 'Deeper market pages, admin workflows, and analytics-ready conversion tracking.'],
];

export default function AboutPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />
      <section className="bg-hero-sheen py-20 text-white">
        <Container>
          <p className="text-xs font-bold uppercase tracking-[0.32em] text-estate-gold">About Aaramv</p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold leading-tight sm:text-6xl">
            A premium advisory layer for Indian property decisions.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/70">
            Aaramv is shaped for visitors who want verified information, calmer discovery, and help
            moving from interest to site visit with confidence.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="Our story"
              title="Less portal fatigue. More guided discovery."
              description="The business is positioned as a trust-led real estate partner for buyers, renters, and investors. The website experience is built to convert high-intent visitors without making the interface feel noisy or transactional."
            />
            <div className="rounded-[2rem] bg-estate-ink p-8 text-white shadow-premium">
              <p className="font-display text-4xl font-semibold">Motto</p>
              <p className="mt-5 text-2xl leading-9 text-white/75">
                Find the right property with calm evidence, local context, and clear next steps.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-estate-ivory py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Values" title="Reliable enough for serious property decisions." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="rounded-[1.5rem] bg-white p-6 shadow-[0_18px_60px_rgba(8,17,31,0.07)]">
                  <Icon className="text-estate-bronze" size={26} aria-hidden="true" />
                  <h2 className="mt-5 font-display text-3xl font-semibold text-estate-ink">{value.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-estate-slate">{value.copy}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <BarChart3 className="text-estate-bronze" size={32} aria-hidden="true" />
              <h2 className="mt-4 font-display text-4xl font-semibold text-estate-ink">Current build timeline</h2>
            </div>
            <div className="grid gap-4">
              {timeline.map(([label, copy]) => (
                <div key={label} className="rounded-[1.25rem] border border-estate-ink/10 bg-white p-5">
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-estate-bronze">{label}</p>
                  <p className="mt-2 text-base font-semibold leading-7 text-estate-charcoal">{copy}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10">
            <ButtonLink href="/contact" variant="primary">
              Contact Aaramv
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CtaBand />
    </main>
  );
}
