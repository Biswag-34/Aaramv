import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, BedDouble, MapPin, MessageCircle, Ruler, ShieldCheck } from 'lucide-react';
import { CtaModalButton } from '@/components/forms/cta-modal-button';
import type { Property } from '@/lib/properties';
import { formatPropertyType } from '@/lib/properties';

type PropertyCardProps = {
  property: Property;
  layout?: 'grid' | 'list';
};

export function PropertyCard({ property, layout = 'grid' }: PropertyCardProps) {
  const isList = layout === 'list';

  return (
    <article
      className={`group overflow-hidden rounded-[1.5rem] border border-estate-ink/10 bg-white shadow-[0_18px_60px_rgba(8,17,31,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-premium ${
        isList ? 'grid md:grid-cols-[0.82fr_1.18fr]' : ''
      }`}
    >
      <Link href={`/property/${property.slug}`} className="relative block min-h-64 overflow-hidden">
        <Image
          src={property.image}
          alt={`${property.title} in ${property.locality}`}
          fill
          sizes={isList ? '(min-width: 768px) 36vw, 100vw' : '(min-width: 1024px) 33vw, 100vw'}
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-estate-ink/75 via-estate-ink/10 to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {property.verified ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-estate-ink">
              <BadgeCheck size={14} aria-hidden="true" />
              Verified
            </span>
          ) : null}
          {property.reraApproved ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-estate-gold px-3 py-1 text-xs font-bold text-estate-ink">
              <ShieldCheck size={14} aria-hidden="true" />
              RERA
            </span>
          ) : null}
        </div>
        <p className="absolute bottom-4 left-4 rounded-full bg-estate-ink/80 px-4 py-2 text-sm font-bold text-white backdrop-blur">
          {property.priceLabel}
        </p>
      </Link>

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-estate-bronze">
              {formatPropertyType(property.listingType)} / {formatPropertyType(property.propertyType)}
            </p>
            <Link href={`/property/${property.slug}`}>
              <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-estate-ink">
                {property.title}
              </h3>
            </Link>
          </div>
          <span className="rounded-full border border-estate-ink/10 px-3 py-1 text-xs font-bold text-estate-slate">
            {property.status}
          </span>
        </div>

        <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-estate-slate">
          <MapPin size={16} aria-hidden="true" />
          {property.locality}, {property.city}
        </p>
        <p className="mt-3 text-sm leading-6 text-estate-slate">{property.shortDescription}</p>

        <div className="mt-5 grid grid-cols-3 gap-2 text-sm">
          <span className="rounded-2xl bg-estate-mist px-3 py-2 font-bold text-estate-ink">
            <BedDouble className="mb-1 text-estate-bronze" size={17} aria-hidden="true" />
            {property.configuration}
          </span>
          <span className="rounded-2xl bg-estate-mist px-3 py-2 font-bold text-estate-ink">
            <Ruler className="mb-1 text-estate-bronze" size={17} aria-hidden="true" />
            {property.areaSqft} sqft
          </span>
          <span className="rounded-2xl bg-estate-mist px-3 py-2 font-bold text-estate-ink">
            <ShieldCheck className="mb-1 text-estate-bronze" size={17} aria-hidden="true" />
            {property.possessionStatus}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/property/${property.slug}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-estate-ink transition hover:text-estate-copper"
          >
            View details
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <CtaModalButton
            buttonLabel="Quick enquiry"
            modalTitle={`Enquire about ${property.title}`}
            sourcePage={`/listings/property-card/${property.slug}`}
            ctaType="property-card-quick-enquiry"
            defaultMessage={`I am interested in ${property.title} at ${property.locality}.`}
            variant="secondary"
            className="px-4 py-2"
            icon={<MessageCircle size={16} aria-hidden="true" />}
          />
        </div>
      </div>
    </article>
  );
}
