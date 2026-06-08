import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Handshake,
  Home as HomeIcon,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CtaModalButton } from '@/components/forms/cta-modal-button';
import { AnimatedReveal, MotionItem } from '@/components/ui/animated-reveal';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { CtaBand } from '@/components/sections/cta-band';
import { HomeSearch } from '@/components/forms/home-search';
import { LeadForm } from '@/components/forms/lead-form';
import { PropertyCard } from '@/components/property/property-card';
import { JsonLd } from '@/components/seo/json-ld';
import { featuredProperties, localities, propertyCategories } from '@/lib/properties';
import { fadeUp } from '@/lib/animations/motion';
import { breadcrumbJsonLd, createPageMetadata, faqJsonLd } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Aaramv | Premium Property Discovery in India',
  description:
    'Discover verified Indian real estate with Aaramv: curated listings, RERA-aware guidance, site visit support, and advisory-led property search.',
  path: '/',
  keywords: ['premium real estate India', 'property discovery platform', 'verified homes India'],
});

const trustItems = [
  { icon: BadgeCheck, label: 'Verified properties', value: '650+' },
  { icon: ShieldCheck, label: 'RERA-aware listings', value: '100%' },
  { icon: Compass, label: 'Expert advisory', value: '1:1' },
  { icon: CalendarDays, label: 'Site visit support', value: '7 days' },
];

const whyChooseUs = [
  'Verified data before every recommendation',
  'Assisted site visits with route and timing support',
  'Investment advisory based on micro-market movement',
  'Transparent process from shortlist to negotiation',
  'Local market knowledge across Indian growth corridors',
];

const processSteps = [
  { icon: Search, label: 'Search', copy: 'Tell us your city, budget, and property goal.' },
  { icon: ClipboardCheck, label: 'Shortlist', copy: 'Receive a tighter, verified set of options.' },
  { icon: CalendarDays, label: 'Visit', copy: 'Book site visits that respect your time.' },
  { icon: Handshake, label: 'Negotiate', copy: 'Compare offers with advisory support.' },
  { icon: CheckCircle2, label: 'Book', copy: 'Move forward only after clear verification.' },
];

const testimonials = [
  {
    name: 'Ananya R.',
    location: 'Whitefield buyer',
    quote: 'Aaramv made the shortlist feel calm. We saw fewer properties but better ones.',
  },
  {
    name: 'Karthik M.',
    location: 'Sarjapur investor',
    quote: 'The locality guidance was sharper than portal browsing. The site visits were well planned.',
  },
  {
    name: 'Neha S.',
    location: 'Indiranagar rental',
    quote: 'The team understood my non-negotiables and did not push irrelevant inventory.',
  },
];

const faqs = [
  {
    question: 'Are all properties verified?',
    answer: 'Aaramv is designed around verified listing data, with RERA-aware checks and advisory review before recommendations.',
  },
  {
    question: 'Do you help with site visits?',
    answer: 'Yes. Assisted site visit journeys are a core conversion path and will become fully connected later.',
  },
  {
    question: 'Can buyers submit custom requirements?',
    answer: 'Yes. Requirement forms capture budget, location, and property preferences so the team can respond with a sharper shortlist.',
  },
];

export default function Home() {
  return (
    <main>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: 'Home', path: '/' }]),
          faqJsonLd(faqs.map((faq) => ({ question: faq.question, answer: faq.answer }))),
        ]}
      />
      <section className="relative overflow-hidden bg-hero-sheen py-20 text-white sm:py-24 lg:py-28">
        <div className="absolute inset-0 bg-estate-grid bg-[length:52px_52px] opacity-25" />
        <Container className="relative">
          <AnimatedReveal stagger className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <MotionItem variants={fadeUp}>
                <p className="text-xs font-bold uppercase tracking-[0.32em] text-estate-gold">
                  Premium Indian Real Estate
                </p>
              </MotionItem>
              <MotionItem variants={fadeUp}>
                <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold leading-[0.95] sm:text-6xl lg:text-7xl">
                  Find a home with calm, clarity, and verified guidance.
                </h1>
              </MotionItem>
              <MotionItem variants={fadeUp}>
                <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                  Aaramv blends premium property discovery, local advisory, and high-intent lead
                  journeys for buyers, renters, and investors across India.
                </p>
              </MotionItem>
              <MotionItem variants={fadeUp}>
                <HomeSearch />
              </MotionItem>
              <MotionItem variants={fadeUp}>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/listings" variant="primary">
                    Explore properties
                    <ArrowRight size={18} aria-hidden="true" />
                  </ButtonLink>
                  <CtaModalButton
                    buttonLabel="Book free consultation"
                    modalTitle="Book a free consultation"
                    sourcePage="home-hero"
                    ctaType="hero-consultation"
                    defaultMessage="I want a free consultation for my property search."
                    variant="light"
                    icon={<CalendarDays size={18} aria-hidden="true" />}
                  />
                </div>
              </MotionItem>
            </div>

            <MotionItem variants={fadeUp}>
              <div className="glass-panel relative min-h-[460px] overflow-hidden rounded-[2rem] p-5">
                <Image
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80"
                  alt="Premium skyline and modern real estate district"
                  fill
                  priority
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  className="object-cover opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-estate-ink via-estate-ink/35 to-transparent" />
                <div className="relative flex h-full min-h-[420px] flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/16 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-white/75">
                      Curated Discovery
                    </span>
                    <HomeIcon className="text-estate-gold" size={22} aria-hidden="true" />
                  </div>
                  <div className="rounded-[1.25rem] border border-white/12 bg-estate-ink/80 p-5 backdrop-blur">
                    <p className="font-display text-3xl font-semibold">Skyline Residences</p>
                    <p className="mt-2 flex items-center gap-2 text-sm text-white/65">
                      <MapPin size={16} aria-hidden="true" />
                      Whitefield, Bengaluru
                    </p>
                    <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
                      {['3 BHK', '1840 sqft', 'Ready soon'].map((item) => (
                        <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.08] p-3 text-white/75">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </MotionItem>
          </AnimatedReveal>
        </Container>
      </section>

      <section className="border-y border-estate-ink/10 bg-estate-ivory py-5">
        <Container>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3 rounded-full bg-estate-mist px-4 py-3">
                  <Icon className="text-estate-bronze" size={18} aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-estate-ink">{item.label}</p>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-estate-slate">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="rounded-[2rem] bg-estate-ink p-8 text-white shadow-premium">
              <p className="font-display text-5xl font-semibold">Aaramv</p>
              <p className="mt-3 text-sm font-bold uppercase tracking-[0.24em] text-estate-gold">
                Advisory-led property discovery
              </p>
              <p className="mt-8 text-lg leading-8 text-white/70">
                Built for people who want less noise than a portal and more transparency than a
                random broker call.
              </p>
            </div>
            <SectionHeading
              eyebrow="Company intro"
              title="A quieter, sharper way to discover Indian real estate."
              description="Aaramv is designed around trust: verified project information, practical micro-market context, and conversion flows that help visitors book visits, request callbacks, and submit requirements without friction."
            />
          </div>
        </Container>
      </section>

      <section className="bg-estate-ivory py-16 sm:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeading
              eyebrow="Featured listings"
              title="Premium homes and investment-ready assets."
              description="Six highlighted listings show curated homes, rentals, plots, and commercial assets with premium discovery context."
            />
            <ButtonLink href="/listings" variant="ghost">
              View all listings
              <ArrowRight size={17} aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.slug} property={property} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Search by location"
            title="Start with a neighbourhood, not a spreadsheet."
            description="Locality cards are configurable for any Indian city. Bengaluru examples are included as the first demo market."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {localities.map((locality) => (
              <Link
                key={locality.name}
                href={`/listings?locality=${encodeURIComponent(locality.name)}`}
                className="rounded-[1.5rem] border border-estate-ink/10 bg-white p-5 shadow-[0_18px_60px_rgba(8,17,31,0.07)] transition hover:-translate-y-1 hover:shadow-premium"
              >
                <p className="font-display text-3xl font-semibold text-estate-ink">{locality.name}</p>
                <p className="mt-2 text-sm font-bold text-estate-bronze">{locality.count} curated options</p>
                <p className="mt-4 text-sm leading-6 text-estate-slate">{locality.note}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-estate-ink py-16 text-white sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-estate-gold">Categories</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              Browse by intent.
            </h2>
            <p className="mt-4 text-base leading-7 text-white/70 sm:text-lg">
              Property category entry points will later map to query filters and SEO landing pages.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {propertyCategories.map((category) => (
              <Link
                key={category}
                href={`/listings?q=${encodeURIComponent(category)}`}
                className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-6 transition hover:-translate-y-1 hover:border-estate-gold/45"
              >
                <Sparkles className="text-estate-gold" size={22} aria-hidden="true" />
                <p className="mt-5 font-display text-3xl font-semibold">{category}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="Why choose us"
              title="Built around trust, speed, and better decisions."
              description="The product experience pushes every important journey toward a clear lead action while keeping the advisory tone premium and useful."
            />
            <div className="grid gap-3">
              {whyChooseUs.map((item) => (
                <div key={item} className="flex gap-3 rounded-[1.25rem] bg-white p-4 shadow-[0_14px_40px_rgba(8,17,31,0.06)]">
                  <CheckCircle2 className="mt-1 shrink-0 text-estate-sage" size={20} aria-hidden="true" />
                  <p className="font-semibold leading-7 text-estate-charcoal">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-estate-mist py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start">
            <SectionHeading
              eyebrow="Lead capture"
              title="Tell us your requirement."
              description="The form is intentionally short for the first interaction, helping visitors request a sharper shortlist without friction."
            />
            <LeadForm sourcePage="home" ctaType="requirement-form" redirectTo="/thank-you" />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Process" title="From search to booking, with fewer blind spots." align="center" />
          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.label} className="rounded-[1.5rem] border border-estate-ink/10 bg-white p-5 text-center">
                  <span className="mx-auto grid size-12 place-items-center rounded-full bg-estate-gold text-estate-ink">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <p className="mt-4 font-display text-2xl font-semibold text-estate-ink">{step.label}</p>
                  <p className="mt-2 text-sm leading-6 text-estate-slate">{step.copy}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-estate-ivory py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Client notes" title="Designed for high-intent property journeys." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure key={testimonial.name} className="rounded-[1.5rem] bg-white p-6 shadow-[0_18px_60px_rgba(8,17,31,0.07)]">
                <blockquote className="text-lg leading-8 text-estate-charcoal">{testimonial.quote}</blockquote>
                <figcaption className="mt-6 text-sm font-bold text-estate-ink">
                  {testimonial.name}
                  <span className="block font-semibold text-estate-slate">{testimonial.location}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Clear answers before a callback." />
          <div className="mt-8 grid gap-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-[1.25rem] border border-estate-ink/10 bg-white p-5">
                <h3 className="font-display text-2xl font-semibold text-estate-ink">{faq.question}</h3>
                <p className="mt-2 text-sm leading-6 text-estate-slate">{faq.answer}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Ready when you are"
        title="Shortlist verified homes, book visits, or ask for a callback."
        description="Every major path now moves visitors toward enquiry, consultation, site visit, WhatsApp, or requirement submission."
      />

    </main>
  );
}
