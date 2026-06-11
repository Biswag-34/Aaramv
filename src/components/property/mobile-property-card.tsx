import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, MapPin } from 'lucide-react';
import type { Property } from '@/lib/properties';

type MobilePropertyCardProps = {
  property: Property;
};

export function MobilePropertyCard({ property }: MobilePropertyCardProps) {
  return (
    <article className="w-[78vw] max-w-[19rem] shrink-0 overflow-hidden rounded-[1.15rem] border border-estate-ink/10 bg-white shadow-[0_14px_34px_rgba(6,35,58,0.09)]">
      <Link href={`/property/${property.slug}`} className="relative block h-36">
        <Image src={property.image} alt={`${property.title} in ${property.locality}`} fill sizes="80vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-estate-ink/70 via-transparent to-transparent" />
        <p className="absolute bottom-2 left-2 rounded-full bg-white/92 px-2.5 py-1 text-[0.68rem] font-bold text-estate-ink">
          {property.priceLabel}
        </p>
        {property.verified ? (
          <span className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-estate-gold text-estate-ink">
            <BadgeCheck size={15} aria-hidden="true" />
          </span>
        ) : null}
      </Link>
      <div className="p-3">
        <h3 className="font-display text-[1.35rem] font-semibold leading-none text-estate-ink">{property.title}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-[0.72rem] font-bold text-estate-slate">
          <MapPin size={13} aria-hidden="true" />
          {property.locality}
        </p>
        <div className="mt-3 grid grid-cols-3 gap-1 text-center text-[0.66rem] font-bold text-estate-ink">
          <span className="rounded-lg bg-estate-mist px-1.5 py-1.5">{property.configuration}</span>
          <span className="rounded-lg bg-estate-mist px-1.5 py-1.5">{property.unitSizeRange || `${property.areaSqft} sqft`}</span>
          <span className="rounded-lg bg-estate-mist px-1.5 py-1.5">{property.possessionStatus}</span>
        </div>
        <Link
          href={`/property/${property.slug}`}
          className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-estate-ink px-3 py-2 text-[0.72rem] font-bold text-white"
        >
          View details
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
