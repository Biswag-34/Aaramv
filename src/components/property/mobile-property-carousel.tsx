import type { Property } from '@/lib/properties';
import { MobilePropertyCard } from '@/components/property/mobile-property-card';

type MobilePropertyCarouselProps = {
  properties: Property[];
};

export function MobilePropertyCarousel({ properties }: MobilePropertyCarouselProps) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-3 lg:hidden">
      <div className="flex snap-x gap-3">
        {properties.map((property) => (
          <div key={property.slug} className="snap-start">
            <MobilePropertyCard property={property} />
          </div>
        ))}
      </div>
    </div>
  );
}
