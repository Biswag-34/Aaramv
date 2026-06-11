import { BarChart3, Compass, Handshake, ShieldCheck } from 'lucide-react';
import { JsonLd } from '@/components/seo/json-ld';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { CtaBand } from '@/components/sections/cta-band';
import { breadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'About Aaramv Reality',
  description: 'Learn about Aaramv Reality, a Bangalore real estate advisory brand built on trust and transparent guidance.',
  path: '/about',
  keywords: ['real estate advisory India', 'Aaramv Reality about', 'property advisory platform'],
});

const values = [
  { icon: ShieldCheck, title: 'Verification first', copy: 'Every recommendation should begin with cleaner property information.' },
  { icon: Compass, title: 'Local intelligence', copy: 'Micro-market context matters as much as project brochures.' },
  { icon: Handshake, title: 'Advisory over pressure', copy: 'The platform should guide users toward better decisions, not louder calls.' },
];

const timeline = [
  ['Discover', 'Understand budget, preferred corridor, asset type, and decision timeline.'],
  ['Compare', 'Shortlist projects by location, ticket size, developer context, and visit readiness.'],
  ['Visit', 'Plan site visits with the right questions around pricing, availability, RERA, and payment terms.'],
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
      <section className="bg-hero-sheen py-10 text-white sm:py-20">
        <Container>
          <p className="text-xs font-bold uppercase tracking-[0.32em] text-estate-gold">About Aaramv Reality</p>
          <h1 className="mt-3 max-w-4xl font-display text-[2.6rem] font-semibold leading-[1] sm:mt-5 sm:text-6xl">
            Bangalore’s trusted property advisory partner.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70 sm:mt-5 sm:text-base sm:leading-8">
            We help buyers and investors choose verified projects with clarity, credibility, and care.
          </p>
        </Container>
      </section>

      <section className="py-8 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="Our story"
              title="Less noise. Better decisions."
              description="Aaramv Reality is built for people who want verified builder projects, clear tradeoffs, and experienced guidance before visiting sites."
            />
            <div className="rounded-[1.5rem] bg-estate-ink p-5 text-white shadow-premium sm:rounded-[2rem] sm:p-8">
              <p className="font-display text-4xl font-semibold">Motto</p>
              <p className="mt-4 text-xl leading-7 text-white/75 sm:mt-5 sm:text-2xl sm:leading-9">
                Trusted homes. Transparent choices.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-estate-ivory py-8 sm:py-20">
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

      <section className="py-8 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <BarChart3 className="text-estate-bronze" size={32} aria-hidden="true" />
              <h2 className="mt-4 font-display text-4xl font-semibold text-estate-ink">Advisory workflow</h2>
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
              Contact Aaramv Reality
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CtaBand />
    </main>
  );
}
