import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  Download,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  ShieldCheck,
} from 'lucide-react';
import { CtaModalButton } from '@/components/forms/cta-modal-button';
import { LeadForm } from '@/components/forms/lead-form';
import { PropertyCard } from '@/components/property/property-card';
import { JsonLd } from '@/components/seo/json-ld';
import { Container } from '@/components/ui/container';
import { CtaBand } from '@/components/sections/cta-band';
import { getPropertyBySlug, getSimilarProperties, properties } from '@/lib/properties';
import { breadcrumbJsonLd, createPageMetadata, faqJsonLd, propertyJsonLd } from '@/lib/seo';

type PropertyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return { title: 'Property not found' };
  }

  return createPageMetadata({
    title: `${property.title} in ${property.locality}, ${property.city}`,
    description: property.shortDescription,
    path: `/property/${property.slug}`,
    image: property.image,
    keywords: [
      property.title,
      `${property.locality} property`,
      `${property.city} real estate`,
      property.propertyType,
      property.configuration,
    ],
  });
}

export default async function PropertyDetailPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const similarProperties = getSimilarProperties(property);
  const highlights = [
    ['Price', property.priceLabel],
    ['Area', `${property.areaSqft} sqft`],
    ['Configuration', property.configuration],
    ['Type', property.propertyType],
    ['Possession', property.possessionStatus],
    ['RERA', property.reraNumber],
  ];
  const propertyFaqs = [
    {
      question: 'Can I book a site visit?',
      answer:
        'Yes. Submit an enquiry and the advisory flow will confirm current details and available visit slots.',
    },
    {
      question: 'Are prices final?',
      answer:
        'Prices are subject to change and should be verified with the authorized representative before any booking decision.',
    },
    {
      question: 'Should I verify RERA?',
      answer:
        'Yes. RERA details should be independently verified through official sources before making a purchase decision.',
    },
  ];

  return (
    <main>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Listings', path: '/listings' },
            { name: property.title, path: `/property/${property.slug}` },
          ]),
          propertyJsonLd(property),
          faqJsonLd(propertyFaqs),
        ]}
      />
      <section className="bg-estate-ink py-6 text-white">
        <Container>
          <Link href="/listings" className="inline-flex items-center gap-2 text-sm font-bold text-white/70 hover:text-white">
            <ArrowRight className="rotate-180" size={16} aria-hidden="true" />
            Back to listings
          </Link>
        </Container>
      </section>

      <section className="bg-estate-ink pb-12 text-white">
        <Container>
          <div className="grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="relative min-h-[460px] overflow-hidden rounded-[2rem]">
              <Image
                src={property.gallery[0]}
                alt={`${property.title} hero image`}
                fill
                priority
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-estate-ink/86 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex flex-wrap gap-2">
                  {property.verified ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-estate-ink">
                      <BadgeCheck size={14} aria-hidden="true" />
                      Verified
                    </span>
                  ) : null}
                  <span className="inline-flex items-center gap-1 rounded-full bg-estate-gold px-3 py-1 text-xs font-bold text-estate-ink">
                    <ShieldCheck size={14} aria-hidden="true" />
                    {property.status}
                  </span>
                </div>
                <h1 className="mt-4 font-display text-5xl font-semibold leading-tight sm:text-6xl">
                  {property.title}
                </h1>
                <p className="mt-3 flex items-center gap-2 text-white/75">
                  <MapPin size={18} aria-hidden="true" />
                  {property.address}
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {property.gallery.slice(1).map((image, index) => (
                <div key={image} className="relative min-h-56 overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={image}
                    alt={`${property.title} gallery image ${index + 2}`}
                    fill
                    sizes="(min-width: 1024px) 28vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
            <article>
              <div className="flex flex-wrap items-start justify-between gap-5">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.24em] text-estate-bronze">
                    {property.locality}, {property.city}
                  </p>
                  <h2 className="mt-3 font-display text-4xl font-semibold text-estate-ink">{property.priceLabel}</h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  <CtaModalButton
                    buttonLabel="Book site visit"
                    modalTitle={`Book a site visit for ${property.title}`}
                    sourcePage={`/property/${property.slug}`}
                    ctaType="book-site-visit"
                    defaultMessage={`I want to book a site visit for ${property.title}.`}
                    icon={<CalendarDays size={17} aria-hidden="true" />}
                    redirectTo="/thank-you"
                  />
                  <CtaModalButton
                    buttonLabel="Brochure"
                    modalTitle={`Download brochure for ${property.title}`}
                    sourcePage={`/property/${property.slug}`}
                    ctaType="download-brochure"
                    defaultMessage={`Please send me the brochure for ${property.title}.`}
                    variant="ghost"
                    icon={<Download size={17} aria-hidden="true" />}
                  />
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {highlights.map(([label, value]) => (
                  <div key={label} className="rounded-[1.25rem] border border-estate-ink/10 bg-white p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-estate-bronze">{label}</p>
                    <p className="mt-2 text-lg font-bold leading-7 text-estate-ink">{value}</p>
                  </div>
                ))}
              </div>

              <section className="mt-12">
                <h2 className="font-display text-4xl font-semibold text-estate-ink">Overview</h2>
                <p className="mt-4 text-base leading-8 text-estate-slate">{property.description}</p>
              </section>

              <section className="mt-12">
                <h2 className="font-display text-4xl font-semibold text-estate-ink">Amenities</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {property.amenities.map((amenity) => (
                    <div key={amenity} className="rounded-2xl bg-estate-mist px-4 py-3 font-semibold text-estate-ink">
                      {amenity}
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-12 grid gap-6 lg:grid-cols-2">
                <div className="rounded-[1.5rem] border border-estate-ink/10 bg-white p-6">
                  <Ruler className="text-estate-bronze" size={24} aria-hidden="true" />
                  <h2 className="mt-4 font-display text-3xl font-semibold text-estate-ink">Floor plan</h2>
                  <p className="mt-3 text-sm leading-6 text-estate-slate">
                    Floor plan and brochure media can be published here as project assets become available.
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-estate-ink/10 bg-white p-6">
                  <MapPin className="text-estate-bronze" size={24} aria-hidden="true" />
                  <h2 className="mt-4 font-display text-3xl font-semibold text-estate-ink">Location</h2>
                  <p className="mt-3 text-sm leading-6 text-estate-slate">
                    Map placeholder for {property.locality}. A map provider can be added later without a paid dependency.
                  </p>
                </div>
              </section>

              <section className="mt-12">
                <h2 className="font-display text-4xl font-semibold text-estate-ink">Nearby landmarks</h2>
                <div className="mt-5 grid gap-3">
                  {property.nearbyLandmarks.map((landmark) => (
                    <p key={landmark} className="rounded-2xl border border-estate-ink/10 bg-white px-4 py-3 font-semibold text-estate-charcoal">
                      {landmark}
                    </p>
                  ))}
                </div>
              </section>

              <section className="mt-12 grid gap-6 lg:grid-cols-2">
                <div className="rounded-[1.5rem] bg-estate-ink p-6 text-white">
                  <Building2 className="text-estate-gold" size={24} aria-hidden="true" />
                  <h2 className="mt-4 font-display text-3xl font-semibold">Developer</h2>
                  <p className="mt-3 text-white/70">{property.developerName}</p>
                </div>
                <div className="rounded-[1.5rem] bg-estate-mist p-6">
                  <h2 className="font-display text-3xl font-semibold text-estate-ink">Investment highlights</h2>
                  <ul className="mt-4 grid gap-3 text-sm font-semibold text-estate-charcoal">
                    {property.investmentHighlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </section>

              <section className="mt-12">
                <h2 className="font-display text-4xl font-semibold text-estate-ink">FAQ</h2>
                <div className="mt-5 grid gap-3">
                  {propertyFaqs.map((faq) => (
                    <div key={faq.question} className="rounded-[1.25rem] border border-estate-ink/10 bg-white p-5">
                      <h3 className="font-display text-2xl font-semibold text-estate-ink">{faq.question}</h3>
                      <p className="mt-2 text-sm leading-6 text-estate-slate">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </article>

            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <LeadForm compact sourcePage={`/property/${property.slug}`} ctaType="sticky-enquiry" title="Enquire about this property" />
              </div>
            </aside>
          </div>

          {similarProperties.length > 0 ? (
            <section className="mt-16">
              <h2 className="font-display text-4xl font-semibold text-estate-ink">Similar properties</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {similarProperties.map((item) => (
                  <PropertyCard key={item.slug} property={item} />
                ))}
              </div>
            </section>
          ) : null}
        </Container>
      </section>

      <CtaBand title="Want this property checked before visiting?" description="Request a callback and we will help verify current pricing, availability, documents, and site visit timing." />

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-estate-ink/10 bg-white p-3 shadow-premium lg:hidden">
        <div className="mx-auto flex max-w-2xl gap-2">
          <CtaModalButton
            buttonLabel="Enquire"
            modalTitle={`Enquire about ${property.title}`}
            sourcePage={`/property/${property.slug}`}
            ctaType="mobile-sticky-enquiry"
            defaultMessage={`I am interested in ${property.title}.`}
            variant="secondary"
            className="flex-1"
            icon={<Phone size={17} aria-hidden="true" />}
          />
          <Link
            href={`/contact?property=${property.slug}&cta=whatsapp`}
            className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#1f9d55] text-sm font-bold text-white"
          >
            <MessageCircle size={17} aria-hidden="true" />
            WhatsApp
          </Link>
        </div>
      </div>
    </main>
  );
}
