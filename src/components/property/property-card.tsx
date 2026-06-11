import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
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
      className={`group overflow-hidden rounded-[1.1rem] border border-estate-ink/10 bg-white shadow-[0_12px_36px_rgba(6,35,58,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-premium sm:rounded-[1.5rem] ${
        isList ? 'grid md:grid-cols-[0.82fr_1.18fr]' : ''
      }`}
    >
      <Link href={`/property/${property.slug}`} className="relative block min-h-36 overflow-hidden sm:min-h-48">
        <Image
          src={property.image}
          alt={`${property.title} in ${property.locality}`}
          fill
          sizes={isList ? '(min-width: 768px) 36vw, 100vw' : '(min-width: 1024px) 33vw, 100vw'}
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-estate-ink/75 via-estate-ink/10 to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5 sm:left-4 sm:top-4 sm:gap-2">
          {property.verified ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[0.66rem] font-bold text-estate-ink sm:px-3 sm:text-xs">
              <BadgeCheck size={14} aria-hidden="true" />
              Verified
            </span>
          ) : null}
          {property.reraApproved ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-estate-gold px-2.5 py-1 text-[0.66rem] font-bold text-estate-ink sm:px-3 sm:text-xs">
              <ShieldCheck size={14} aria-hidden="true" />
              RERA
            </span>
          ) : null}
        </div>
        <p className="absolute bottom-3 left-3 rounded-full bg-estate-ink/84 px-3 py-1.5 text-xs font-bold text-white backdrop-blur sm:bottom-4 sm:left-4 sm:px-4 sm:py-2 sm:text-sm">
          {property.priceLabel}
        </p>
      </Link>

      <div className="p-3">
        <div className="flex items-start justify-between gap-2 sm:gap-4">
          <div>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-estate-bronze sm:text-xs">
              {formatPropertyType(property.listingType)} / {formatPropertyType(property.propertyType)}
            </p>
            <Link href={`/property/${property.slug}`}>
              <h3 className="mt-1 font-display text-[1.35rem] font-semibold leading-tight text-estate-ink sm:text-[1.45rem]">
                {property.title}
              </h3>
            </Link>
          </div>
          <span className="rounded-full border border-estate-ink/10 px-2 py-1 text-[0.62rem] font-bold text-estate-slate sm:px-3 sm:text-xs">
            {property.status}
          </span>
        </div>

        <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-estate-slate sm:gap-2">
          <MapPin size={14} aria-hidden="true" />
          {property.locality}, {property.city}
        </p>

        <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center text-[0.68rem] sm:text-xs">
          <span className="rounded-xl bg-estate-mist px-2 py-2 font-bold text-estate-ink">
            {property.configuration}
          </span>
          <span className="rounded-xl bg-estate-mist px-2 py-2 font-bold text-estate-ink">
            {property.unitSizeRange || `${property.areaSqft} sqft`}
          </span>
          <span className="rounded-xl bg-estate-mist px-2 py-2 font-bold text-estate-ink">
            {property.possessionStatus}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 sm:gap-3">
          <Link
            href={`/property/${property.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-estate-ink transition hover:text-estate-copper sm:gap-2 sm:text-sm"
          >
            View details
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link
            href={`/property/${property.slug}#enquire`}
            className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-full bg-estate-ink px-3 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-estate-navy sm:min-h-10 sm:gap-2 sm:px-4 sm:text-sm"
          >
            <MessageCircle size={16} aria-hidden="true" />
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}
