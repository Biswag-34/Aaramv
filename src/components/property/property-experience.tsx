'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Building2,
  CalendarDays,
  Download,
  Eye,
  FileText,
  MapPin,
  MessageCircle,
  PhoneCall,
  Ruler,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { LeadForm } from '@/components/forms/lead-form';
import { PropertyCard } from '@/components/property/property-card';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import type { getPropertyDecisionData, Property, PropertyLeadMagnet } from '@/lib/properties';
import { formatPropertyType } from '@/lib/properties';
import { siteConfig } from '@/config/site';

type PropertyDecisionData = ReturnType<typeof getPropertyDecisionData>;

type PropertyExperienceProps = {
  property: Property;
  similarProperties: Property[];
  decision: PropertyDecisionData;
};

const actionTypeClass: Record<PropertyLeadMagnet['type'], string> = {
  'price-sheet': 'bg-estate-gold text-estate-ink',
  brochure: 'bg-estate-sky text-estate-ink',
  'site-visit': 'bg-estate-ink text-white',
  callback: 'bg-estate-mist text-estate-ink',
  'investment-note': 'bg-estate-blush text-estate-ink',
};

function uniqueItems(items: string[]) {
  return Array.from(new Set(items.filter(Boolean)));
}

export function PropertyExperience({ property, similarProperties, decision }: PropertyExperienceProps) {
  const gallery = useMemo(
    () => uniqueItems([property.image, ...property.gallery, property.masterPlanImage]).slice(0, 5),
    [property.gallery, property.image, property.masterPlanImage],
  );
  const [activeImage, setActiveImage] = useState(gallery[0] ?? property.image);
  const [selectedMagnet, setSelectedMagnet] = useState(decision.leadMagnets[0]);
  const whatsappText = encodeURIComponent(
    `Hi Aaramv, I am interested in ${property.title} at ${property.locality}. Please share current details.`,
  );

  const quickStats = [
    { label: 'From', value: property.priceLabel, icon: BadgeCheck },
    { label: 'Homes', value: property.configuration, icon: Building2 },
    { label: 'Size', value: property.unitSizeRange || `${property.areaSqft} sqft`, icon: Ruler },
    { label: 'Possession', value: property.possessionStatus, icon: CalendarDays },
    { label: 'Scale', value: [property.landArea, property.unitCount].filter(Boolean).join(' / '), icon: BarChart3 },
    { label: 'RERA', value: property.reraNumber || 'Verify phase-wise', icon: ShieldCheck },
  ].filter((item) => item.value);

  const proofChips = [
    property.towerCount,
    property.floorStructure,
    property.clubhouse,
    property.openSpace,
    `${property.amenities.length} amenities`,
    property.localBrochure.fileName ? `${property.localBrochure.pages}p brochure` : '',
  ].filter(Boolean);

  const topUnits = property.unitVariants.slice(0, 6);
  const topSpecifications = property.specifications.slice(0, 4);
  const topAmenities = property.amenities.slice(0, 12);

  return (
    <main className="bg-estate-pearl">
      <section className="bg-estate-ink pb-6 pt-3 text-white sm:pb-8 sm:pt-4">
        <Container>
          <Link href="/listings" className="inline-flex items-center gap-2 text-xs font-bold text-white/65 hover:text-white sm:text-sm">
            <ArrowRight className="rotate-180" size={16} aria-hidden="true" />
            Back to listings
          </Link>

          <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_350px] lg:items-start">
            <div>
              <div className="flex flex-wrap gap-1.5">
                {property.verified ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[0.66rem] font-bold text-estate-ink">
                    <BadgeCheck size={14} aria-hidden="true" />
                    Verified data
                  </span>
                ) : null}
                <span className="rounded-full border border-white/15 bg-white/[0.08] px-2.5 py-1 text-[0.66rem] font-bold text-white/75">
                  {formatPropertyType(property.propertyType)} / {property.category}
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.08] px-2.5 py-1 text-[0.66rem] font-bold text-white/75">
                  {property.microMarket}
                </span>
              </div>

              <h1 className="mt-3 max-w-4xl font-display text-[2.4rem] font-semibold leading-[0.98] sm:text-6xl">
                {property.title}
              </h1>
              <p className="mt-2 flex items-start gap-2 text-xs font-semibold leading-5 text-white/70 sm:text-base sm:leading-6">
                <MapPin className="mt-1 shrink-0" size={18} aria-hidden="true" />
                {property.address}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/72 sm:text-base sm:leading-8">{decision.heroTagline}</p>
            </div>

            <aside className="hidden rounded-[1.5rem] border border-white/10 bg-white/[0.08] p-2 backdrop-blur lg:sticky lg:top-24 lg:block">
              <LeadForm
                compact
                sourcePage={`/property/${property.slug}`}
                ctaType={`property-${selectedMagnet.type}`}
                title={selectedMagnet.title}
                eyebrow="Project action"
                description={selectedMagnet.description}
                defaultMessage={`I am interested in ${property.title}. CTA selected: ${selectedMagnet.title}.`}
                submitLabel={selectedMagnet.cta}
                tone="warm"
                redirectTo="/thank-you"
              />
            </aside>
          </div>
        </Container>
      </section>

      <section className="py-4 sm:py-6">
        <Container>
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
            <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_170px]">
              <div className="relative min-h-[260px] overflow-hidden rounded-[1.5rem] bg-estate-ink shadow-premium sm:min-h-[460px] sm:rounded-[2rem]">
                <Image
                  src={activeImage}
                  alt={`${property.title} selected visual`}
                  fill
                  priority
                  sizes="(min-width: 1280px) 62vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-estate-ink/82 via-estate-ink/12 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 grid gap-3 rounded-[1.15rem] border border-white/10 bg-estate-ink/84 p-3 text-white backdrop-blur sm:grid-cols-[1fr_auto] sm:items-end">
                  <div>
                    <p className="text-[0.66rem] font-bold uppercase tracking-[0.22em] text-estate-gold">Aaramv verdict</p>
                    <p className="mt-1.5 line-clamp-3 text-xs leading-5 text-white/78 sm:text-sm sm:leading-6">{decision.cpVerdict}</p>
                  </div>
                  <a
                    href="#quick-actions"
                    className="inline-flex min-h-10 items-center justify-center rounded-full bg-estate-gold px-4 text-xs font-bold text-estate-ink"
                  >
                    Take action
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-5 gap-2 lg:grid-cols-1">
                {gallery.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    className={`relative min-h-16 overflow-hidden rounded-xl border sm:min-h-20 sm:rounded-2xl ${
                      activeImage === image ? 'border-estate-gold' : 'border-transparent'
                    }`}
                    onClick={() => setActiveImage(image)}
                    aria-label={`View ${property.title} image ${index + 1}`}
                  >
                    <Image src={image} alt="" fill sizes="160px" className="object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div id="quick-actions" className="grid gap-3">
              <div className="rounded-[1.35rem] border border-estate-ink/10 bg-white p-3 shadow-[0_14px_42px_rgba(6,35,58,0.08)]">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-estate-bronze">Quick actions</p>
                <div className="mt-3 grid gap-2">
                  {decision.leadMagnets.map((magnet) => (
                    <a
                      key={magnet.title}
                      href="#enquire"
                      onClick={() => setSelectedMagnet(magnet)}
                      className={`flex min-h-11 items-center justify-between rounded-2xl px-3 text-xs font-bold transition hover:-translate-y-0.5 ${
                        selectedMagnet.title === magnet.title ? 'bg-estate-ink text-white' : actionTypeClass[magnet.type]
                      }`}
                    >
                      {magnet.title}
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  ))}
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}?text=${whatsappText}`}
                    className="flex min-h-11 items-center justify-between rounded-2xl bg-[#1f9d55] px-3 text-xs font-bold text-white"
                  >
                    WhatsApp advisor
                    <MessageCircle size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div id="enquire" className="rounded-[1.35rem] border border-estate-ink/10 bg-white p-2 shadow-[0_14px_42px_rgba(6,35,58,0.08)] lg:hidden">
                <LeadForm
                  compact
                  sourcePage={`/property/${property.slug}`}
                  ctaType={`property-${selectedMagnet.type}`}
                  title={selectedMagnet.title}
                  eyebrow="Project action"
                  description={selectedMagnet.description}
                  defaultMessage={`I am interested in ${property.title}. CTA selected: ${selectedMagnet.title}.`}
                  submitLabel={selectedMagnet.cta}
                  tone="warm"
                  redirectTo="/thank-you"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-5 sm:pb-8">
        <Container>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {quickStats.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.label} className="rounded-[1.2rem] border border-estate-ink/10 bg-white p-3 shadow-[0_12px_34px_rgba(6,35,58,0.07)]">
                  <div className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-estate-ink text-estate-gold">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-estate-bronze">{item.label}</p>
                      <p className="mt-1 text-sm font-bold leading-5 text-estate-ink">{item.value}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-estate-mist py-5 sm:py-8">
        <Container>
          <div className="grid gap-4 xl:grid-cols-[1.08fr_0.92fr]">
            <div className="rounded-[1.5rem] bg-estate-ink p-4 text-white shadow-premium sm:rounded-[2rem] sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-estate-gold">Why it stands out</p>
                  <h2 className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-4xl">USP snapshot.</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {proofChips.slice(0, 4).map((chip) => (
                    <span key={chip} className="rounded-full border border-white/10 bg-white/[0.08] px-3 py-1.5 text-[0.68rem] font-bold text-white/78">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {decision.specialPros.slice(0, 3).map((pro, index) => (
                  <article key={pro.title} className="rounded-[1.15rem] border border-white/10 bg-white/[0.07] p-3">
                    <span className="grid size-8 place-items-center rounded-full bg-estate-gold text-xs font-black text-estate-ink">{index + 1}</span>
                    <h3 className="mt-3 font-display text-xl font-semibold">{pro.title}</h3>
                    <p className="mt-1.5 line-clamp-4 text-xs leading-5 text-white/68">{pro.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-estate-ink/10 bg-white p-4 shadow-[0_14px_42px_rgba(6,35,58,0.08)] sm:rounded-[2rem] sm:p-5">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-estate-bronze">Aaramv checks</p>
              <div className="mt-4 grid gap-3">
                {decision.fitScores.map((metric) => (
                  <div key={metric.label}>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-bold text-estate-ink">{metric.label}</p>
                      <p className="text-sm font-bold text-estate-bronze">{metric.value}/100</p>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-estate-mist">
                      <div className="h-full rounded-full bg-estate-bronze" style={{ width: `${metric.value}%` }} />
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-estate-slate">{metric.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-5 sm:py-8">
        <Container>
          <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
            <div className="overflow-hidden rounded-[1.5rem] border border-estate-ink/10 bg-white shadow-[0_14px_42px_rgba(6,35,58,0.08)] sm:rounded-[2rem]">
              <div className="flex items-center justify-between gap-3 border-b border-estate-ink/10 p-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-estate-bronze">Unit price matrix</p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-estate-ink">Quick compare.</h2>
                </div>
                <FileText className="text-estate-bronze" size={22} aria-hidden="true" />
              </div>
              <div className="divide-y divide-estate-ink/10">
                {topUnits.map((unit) => (
                  <div key={`${unit.type}-${unit.sizeSqft}-${unit.priceLabel}`} className="grid grid-cols-[1fr_auto] gap-3 p-3 text-sm">
                    <div>
                      <p className="font-bold text-estate-ink">{unit.type}</p>
                      <p className="mt-0.5 text-xs font-semibold text-estate-slate">{unit.sizeSqft} sqft</p>
                    </div>
                    <p className="text-right text-xs font-black text-estate-bronze">{unit.priceLabel}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[1.5rem] border border-estate-ink/10 bg-white p-4 shadow-[0_14px_42px_rgba(6,35,58,0.08)] sm:rounded-[2rem]">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-estate-bronze">Location clarity</p>
                <div className="mt-3 grid gap-2">
                  {decision.locationInsights.slice(0, 3).map((insight) => (
                    <div key={`${insight.label}-${insight.value}`} className="rounded-2xl bg-estate-mist p-3">
                      <p className="text-[0.66rem] font-bold uppercase tracking-[0.18em] text-estate-bronze">{insight.label}</p>
                      <p className="mt-1 font-display text-xl font-semibold text-estate-ink">{insight.value}</p>
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-estate-slate">{insight.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-estate-ink/10 bg-white p-4 shadow-[0_14px_42px_rgba(6,35,58,0.08)] sm:rounded-[2rem]">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-estate-bronze">Specs and amenities</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {topAmenities.map((amenity) => (
                    <span key={amenity} className="rounded-full bg-estate-mist px-3 py-1.5 text-[0.68rem] font-bold text-estate-ink">
                      {amenity}
                    </span>
                  ))}
                </div>
                <div className="mt-4 grid gap-2">
                  {topSpecifications.map((spec) => (
                    <details key={`${spec.section}-${spec.description}`} className="rounded-2xl border border-estate-ink/10 bg-estate-pearl p-3">
                      <summary className="cursor-pointer text-xs font-bold text-estate-ink">{spec.section || 'Specification'}</summary>
                      <p className="mt-2 text-xs leading-5 text-estate-slate">{spec.description}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-estate-ink py-5 text-white sm:py-8">
        <Container>
          <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-estate-gold">Visit and documents</p>
              <h2 className="mt-2 font-display text-3xl font-semibold">Ready-to-act checkpoints.</h2>
              <p className="mt-2 text-sm leading-6 text-white/68">{decision.priceHistoryNote}</p>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {decision.visitWindows.map((window) => (
                <a
                  key={window}
                  href="#quick-actions"
                  onClick={() =>
                    setSelectedMagnet({
                      title: `Visit window: ${window}`,
                      description: `Share your details and Aaramv will help coordinate a ${window.toLowerCase()} visit for ${property.title}.`,
                      cta: 'Book visit window',
                      type: 'site-visit',
                    })
                  }
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-3 text-xs font-bold text-white transition hover:bg-white/[0.12]"
                >
                  <CalendarDays size={15} aria-hidden="true" />
                  {window}
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {similarProperties.length > 0 ? (
        <section className="bg-estate-ivory py-5 sm:py-8">
          <Container>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-estate-bronze">Compare next</p>
                <h2 className="mt-1 font-display text-3xl font-semibold text-estate-ink">Similar projects</h2>
              </div>
              <ButtonLink href="/listings" variant="ghost">
                View all
                <Eye size={17} aria-hidden="true" />
              </ButtonLink>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {similarProperties.map((item) => (
                <PropertyCard key={item.slug} property={item} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <aside className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 lg:grid lg:gap-2">
        <a
          href="#quick-actions"
          className="grid size-12 place-items-center rounded-full bg-estate-gold text-estate-ink shadow-glow transition hover:-translate-y-0.5"
          aria-label="Open project actions"
        >
          <Sparkles size={19} aria-hidden="true" />
        </a>
        <a
          href={`https://wa.me/${siteConfig.whatsapp}?text=${whatsappText}`}
          className="grid size-12 place-items-center rounded-full bg-[#1f9d55] text-white shadow-[0_16px_40px_rgba(31,157,85,0.24)] transition hover:-translate-y-0.5"
          aria-label="WhatsApp Aaramv advisor"
        >
          <MessageCircle size={19} aria-hidden="true" />
        </a>
        <a
          href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
          className="grid size-12 place-items-center rounded-full bg-estate-ink text-white shadow-premium transition hover:-translate-y-0.5"
          aria-label="Call Aaramv"
        >
          <PhoneCall size={19} aria-hidden="true" />
        </a>
      </aside>

      <div className="fixed inset-x-0 bottom-[4.55rem] z-40 px-3 lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2 rounded-[1.25rem] border border-estate-ink/10 bg-white/95 p-2 shadow-premium backdrop-blur">
          <a
            href="#quick-actions"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-estate-ink px-4 text-sm font-bold text-white"
          >
            <PhoneCall size={17} aria-hidden="true" />
            Enquire
          </a>
          <a
            href={property.localBrochure.relativePath || property.brochureUrl || '#quick-actions'}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-estate-gold px-4 text-sm font-bold text-estate-ink"
          >
            <Download size={17} aria-hidden="true" />
            Brochure
          </a>
        </div>
      </div>
    </main>
  );
}
