import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Compass,
  Home as HomeIcon,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { LeadForm } from '@/components/forms/lead-form';
import { AnimatedInfoList } from '@/components/sections/animated-info-list';
import { CompactFaq } from '@/components/sections/compact-faq';
import { MicroMarketMap } from '@/components/sections/micro-market-map';
import { RealEstateStoryPanel } from '@/components/sections/real-estate-story-panel';
import { MobilePropertyCarousel } from '@/components/property/mobile-property-carousel';
import { AnimatedReveal, MotionItem } from '@/components/ui/animated-reveal';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { PropertyCard } from '@/components/property/property-card';
import { JsonLd } from '@/components/seo/json-ld';
import { featuredProperties, localities } from '@/lib/properties';
import { fadeUp } from '@/lib/animations/motion';
import { breadcrumbJsonLd, createPageMetadata, faqJsonLd } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Bangalore Real Estate CP Consultation',
  description:
    'Aaramv helps Bangalore buyers shortlist verified homes, compare micro-markets, plan site visits, and request current price sheets through CP-led advisory.',
  path: '/',
  keywords: ['Bangalore real estate CP', 'Bangalore property consultant', 'site visit booking Bangalore'],
});

const trustItems = [
  { icon: ShieldCheck, label: 'Verified basics', value: 'RERA + availability' },
  { icon: Compass, label: 'Local CP lens', value: 'Area-first advice' },
  { icon: CalendarDays, label: 'Visit planning', value: 'Route + questions' },
  { icon: BadgeCheck, label: 'Shortlist clarity', value: 'Less noise' },
];

const leadPaths = [
  {
    icon: 'clipboard' as const,
    title: 'Current price sheet',
    copy: 'Confirm availability, floor-rise, payment plan, and live offers before you visit.',
    cta: 'Send price sheet',
  },
  {
    icon: 'calendar' as const,
    title: 'Guided site visit',
    copy: 'Get a visit route, inspection checklist, and the right questions for the sales team.',
    cta: 'Plan my visit',
  },
  {
    icon: 'trending' as const,
    title: 'Investment fit check',
    copy: 'Compare rent pull, resale depth, corridor growth, and competing supply.',
    cta: 'Check fit',
  },
];

const cpStrengths = [
  {
    icon: 'shield' as const,
    title: 'Verified before shortlist',
    copy: 'We focus on current availability, RERA basics, builder credibility, and visit readiness.',
    cta: 'Ask what is verified',
  },
  {
    icon: 'compass' as const,
    title: 'Bangalore corridor view',
    copy: 'Whitefield, Sarjapur, Hebbal, JP Nagar, and airport-side belts are compared by commute, demand, and livability.',
    cta: 'Compare corridors',
  },
  {
    icon: 'message' as const,
    title: 'Clear next step',
    copy: 'Price sheet, brochure, callback, or site visit. You choose the touchpoint that matches your stage.',
    cta: 'Choose next step',
  },
];

const faqs = [
  {
    question: 'Can I get price details first?',
    answer: 'Yes. Share your budget and preferred area, and Aaramv can send current price-sheet notes before you plan a visit.',
  },
  {
    question: 'Why use a CP advisor?',
    answer:
      'A CP advisor helps compare projects, verify basics, plan site visits, and explain tradeoffs that listing portals usually miss.',
  },
  {
    question: 'Do you cover only Bangalore?',
    answer: 'The current focus is Bangalore, especially active residential and investment corridors where local comparison matters.',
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

      <section className="relative isolate overflow-hidden bg-estate-ink py-6 text-white sm:py-14 lg:py-20">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80"
          alt="Premium city skyline used as a temporary Aaramv brand banner"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(6,35,58,0.92)_0%,rgba(8,55,84,0.76)_46%,rgba(21,154,156,0.25)_100%)]" />
        <div className="absolute inset-0 -z-10 bg-estate-grid bg-[length:42px_42px] opacity-18" />

        <Container>
          <AnimatedReveal stagger className="grid gap-5 lg:grid-cols-[0.9fr_0.55fr] lg:items-end">
            <div className="max-w-3xl">
              <MotionItem variants={fadeUp}>
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-estate-gold backdrop-blur">
                  <HomeIcon size={14} aria-hidden="true" />
                  Bangalore real estate advisory
                </p>
              </MotionItem>
              <MotionItem variants={fadeUp}>
                <h1 className="mt-4 font-display text-[2.45rem] font-semibold leading-[0.98] sm:mt-5 sm:text-6xl lg:text-7xl">
                  Find the right Bangalore property with calm, clear guidance.
                </h1>
              </MotionItem>
              <MotionItem variants={fadeUp}>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-white/74 sm:mt-5 sm:text-lg sm:leading-8">
                  Aaramv helps you shortlist verified homes, compare areas, and plan site visits without portal noise.
                </p>
              </MotionItem>
              <MotionItem variants={fadeUp}>
                <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                  <ButtonLink href="#consultation" className="px-4">
                    Get my shortlist
                    <ArrowRight size={17} aria-hidden="true" />
                  </ButtonLink>
                  <ButtonLink href="/listings" variant="light" className="px-4">
                    View properties
                  </ButtonLink>
                </div>
              </MotionItem>
            </div>

            <MotionItem variants={fadeUp}>
              <div className="rounded-[1.35rem] border border-white/14 bg-white/[0.1] p-3 shadow-premium backdrop-blur sm:p-4">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-estate-gold">First touchpoint</p>
                <h2 className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">Need a visit-worthy shortlist?</h2>
                <p className="mt-2 text-xs leading-5 text-white/68 sm:text-sm sm:leading-6">
                  Share budget, location, and timeline. We will suggest options worth checking first.
                </p>
                <Link
                  href="#consultation"
                  className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-estate-gold px-4 text-sm font-bold text-estate-ink transition hover:-translate-y-0.5"
                >
                  Start in 30 seconds
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </MotionItem>
          </AnimatedReveal>

          <div className="mt-6 grid grid-cols-2 gap-2 sm:mt-8 sm:grid-cols-4">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.08] p-2.5 backdrop-blur sm:p-3">
                  <Icon className="text-estate-gold" size={18} aria-hidden="true" />
                  <p className="mt-2 text-xs font-bold sm:mt-3 sm:text-sm">{item.label}</p>
                  <p className="mt-1 text-xs leading-5 text-white/58">{item.value}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section id="consultation" className="bg-estate-sky/45 py-6 sm:py-10">
        <Container>
          <div className="grid gap-4 rounded-[1.5rem] border border-estate-ink/10 bg-white p-3 shadow-[0_16px_48px_rgba(6,35,58,0.1)] sm:rounded-[2rem] sm:p-4 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
            <RealEstateStoryPanel
              eyebrow="Quick consult"
              title="Tell us what you want. We will filter the noise."
              description="No popups, no long questionnaire. Just enough detail to match you with useful Bangalore options."
              variant="consult"
            />
            <LeadForm
              sourcePage="/"
              ctaType="home-shortlist-strip"
              title="Get a trusted shortlist"
              eyebrow="Start here"
              description="Share your budget and preferred area. We will suggest verified options worth seeing."
              defaultMessage="I want a CP-guided Bangalore property shortlist."
              submitLabel="Send my shortlist"
              tone="warm"
              redirectTo="/thank-you"
            />
          </div>
        </Container>
      </section>

      <section className="hidden bg-estate-pearl py-12 sm:block lg:py-16">
        <Container>
          <div className="grid gap-5 rounded-[2rem] border border-estate-ink/10 bg-estate-sky/35 p-4 shadow-[0_18px_55px_rgba(6,35,58,0.08)] lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
            <RealEstateStoryPanel
              eyebrow="Lead touchpoints"
              title="Help at the right moment."
              description="Price sheet, brochure, visit plan, callback, or WhatsApp. Useful choices, not intrusive popups."
              variant="touchpoints"
            />
            <AnimatedInfoList items={leadPaths} />
          </div>
        </Container>
      </section>

      <section className="bg-estate-mist py-8 sm:py-14">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Property highlights"
              title="Properties worth a closer look."
              description="Essentials first: price, area, configuration, status, and a clear path to details."
            />
            <ButtonLink href="/listings" variant="ghost">
              Explore all
              <ArrowRight size={17} aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="mt-5 lg:hidden">
            <MobilePropertyCarousel properties={featuredProperties.slice(0, 6)} />
          </div>
          <div className="mt-7 hidden gap-4 lg:grid lg:grid-cols-3">
            {featuredProperties.slice(0, 6).map((property) => (
              <PropertyCard key={property.slug} property={property} />
            ))}
          </div>
        </Container>
      </section>

      <section className="hidden bg-estate-sky/45 py-12 sm:block lg:py-16">
        <Container>
          <div className="grid gap-5 rounded-[2rem] border border-estate-ink/10 bg-white p-4 shadow-[0_18px_55px_rgba(6,35,58,0.08)] lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
            <RealEstateStoryPanel
              eyebrow="Bangalore micro-markets"
              title="Start with the right area."
              description="Every corridor has a different commute story, price band, rental pull, and resale depth."
              variant="micromarket"
            />
            <MicroMarketMap localities={localities} />
          </div>
        </Container>
      </section>

      <section className="bg-estate-ivory py-8 sm:py-14">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div className="relative hidden min-h-[360px] overflow-hidden rounded-[2rem] sm:block">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80"
                alt="Premium home interior representing Aaramv property advisory"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-estate-ink/72 via-estate-ink/10 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-[1.25rem] border border-white/12 bg-estate-ink/78 p-4 text-white backdrop-blur">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-estate-gold">CP advantage</p>
                <p className="mt-2 font-display text-3xl font-semibold">Advice before action.</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-estate-bronze">Why Aaramv</p>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-estate-ink sm:text-5xl">
                Built for buyers who want clarity, not pressure.
              </h2>
              <div className="mt-6">
                <AnimatedInfoList items={cpStrengths} />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href="#consultation"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-estate-gold px-4 text-sm font-bold text-estate-ink"
                >
                  <PhoneCall size={17} aria-hidden="true" />
                  Request call
                </a>
                <a
                  href="#consultation"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-estate-ink/10 bg-white px-4 text-sm font-bold text-estate-ink"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Ask advisor
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="hidden py-12 sm:block lg:py-16">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="rounded-[2rem] bg-estate-mist p-8">
              <Sparkles className="text-estate-bronze" size={26} aria-hidden="true" />
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-estate-ink">
                Ready for a visit-worthy shortlist?
              </h2>
              <p className="mt-4 text-sm leading-7 text-estate-slate">
                Tell us what matters: budget, commute, possession timeline, and preferred lifestyle. We will narrow it down.
              </p>
            </div>
            <LeadForm
              sourcePage="/"
              ctaType="home-bottom-consultation"
              title="Request consultation"
              eyebrow="Final check"
              description="For buyers, investors, and families comparing Bangalore projects."
              defaultMessage="I want Aaramv to help me compare Bangalore property options."
              showMessage
              submitLabel="Request consultation"
              redirectTo="/thank-you"
            />
          </div>
        </Container>
      </section>

      <section className="bg-estate-mist py-8 sm:py-14">
        <Container>
          <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <SectionHeading
              eyebrow="FAQ"
              title="Quick answers."
              description="Short, useful answers before you share details or schedule a visit."
            />
            <CompactFaq items={faqs} />
          </div>
        </Container>
      </section>
    </main>
  );
}
