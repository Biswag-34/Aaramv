import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { LeadForm } from '@/components/forms/lead-form';
import { JsonLd } from '@/components/seo/json-ld';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { siteConfig } from '@/config/site';
import { breadcrumbJsonLd, createPageMetadata, faqJsonLd } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Contact Aaramv',
  description: 'Contact Aaramv for property enquiries, site visits, callbacks, and requirement submissions.',
  path: '/contact',
  keywords: ['book site visit', 'property callback', 'real estate enquiry India'],
});

const contactCards = [
  { icon: Phone, label: 'Phone', value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, '')}` },
  { icon: Mail, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: MapPin, label: 'Address', value: 'Bengaluru, Karnataka, India' },
  { icon: Clock, label: 'Office hours', value: 'Mon - Sat, 10:00 AM - 7:00 PM' },
];

const contactFaqs = [
  {
    question: 'Can I book a site visit?',
    answer: 'Yes. Submit the form with your requirement and preferred next step.',
  },
  {
    question: 'Can I request only verified properties?',
    answer: 'Yes. Aaramv can prioritize verified and RERA-aware options in your shortlist.',
  },
  {
    question: 'Do you support rentals?',
    answer: 'Yes. Aaramv supports buy, rent, new launch, plotted, villa, apartment, and commercial enquiries.',
  },
];

export default function ContactPage() {
  return (
    <main>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
          faqJsonLd(contactFaqs),
        ]}
      />
      <section className="bg-hero-sheen py-20 text-white">
        <Container>
          <p className="text-xs font-bold uppercase tracking-[0.32em] text-estate-gold">Contact</p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold leading-tight sm:text-6xl">
            Request a callback, site visit, or curated shortlist.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/70">
            Keep the first step simple. Share your requirement and Aaramv can guide the next action.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={`https://wa.me/${siteConfig.whatsapp}`} variant="primary">
              <MessageCircle size={17} aria-hidden="true" />
              WhatsApp
            </ButtonLink>
            <ButtonLink href="/listings" variant="light">
              Browse listings
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <SectionHeading
                eyebrow="Requirement form"
                title="Tell us what would make a property worth visiting."
                description="Share your goal once and our follow-up can focus on the right budget band, locality, and property type."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {contactCards.map((card) => {
                  const Icon = card.icon;
                  const content = (
                    <div className="rounded-[1.25rem] border border-estate-ink/10 bg-white p-5">
                      <Icon className="text-estate-bronze" size={22} aria-hidden="true" />
                      <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-estate-slate">{card.label}</p>
                      <p className="mt-2 text-sm font-bold leading-6 text-estate-ink">{card.value}</p>
                    </div>
                  );

                  return card.href ? (
                    <a key={card.label} href={card.href}>
                      {content}
                    </a>
                  ) : (
                    <div key={card.label}>{content}</div>
                  );
                })}
              </div>
            </div>
            <LeadForm
              sourcePage="contact"
              ctaType="contact-requirement"
              title="Contact Aaramv"
              redirectTo="/thank-you"
              showMessage
            />
          </div>
        </Container>
      </section>

      <section className="bg-estate-ivory py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading eyebrow="Bangalore coverage" title="CP support across key growth corridors." description="Aaramv focuses on practical Bangalore property decisions across IT corridors, established family markets, airport-side growth zones, and premium central neighbourhoods." />
            <div className="min-h-80 rounded-[2rem] border border-estate-ink/10 bg-estate-grid bg-[length:42px_42px] p-6">
              <div className="flex h-full min-h-64 items-center justify-center rounded-[1.5rem] bg-white/75 text-center font-display text-3xl font-semibold text-estate-ink">
                Whitefield / Sarjapur / Hebbal / JP Nagar / HSR / Yelahanka
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Contact questions." />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {contactFaqs.map((faq) => (
              <div key={faq.question} className="rounded-[1.25rem] bg-white p-5">
                <h2 className="font-display text-2xl font-semibold text-estate-ink">{faq.question}</h2>
                <p className="mt-2 text-sm leading-6 text-estate-slate">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
