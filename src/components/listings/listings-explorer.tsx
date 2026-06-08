'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Filter, Grid2X2, List, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PropertyCard } from '@/components/property/property-card';
import type { Property } from '@/lib/properties';
import { getPopularLocations, getRecommendedProperties } from '@/lib/search/propertySearch';

type ListingFilters = {
  q?: string;
  city?: string;
  locality?: string;
  propertyType?: string;
  listingType?: string;
  budget?: string;
  configuration?: string;
  possessionStatus?: string;
  furnishing?: string;
  amenities?: string;
  rera?: string;
  featured?: string;
  verified?: string;
  sort?: string;
};

type ListingsExplorerProps = {
  properties: Property[];
  initialFilters: ListingFilters;
};

const propertyTypes = ['apartment', 'villa', 'plot', 'commercial'];
const listingTypes = ['buy', 'rent', 'new-launch'];
const amenities = ['Clubhouse', 'Pool', 'Gym', 'Security', 'EV charging', 'Private garden'];

function matchesText(property: Property, value = '') {
  const query = value.trim().toLowerCase();
  if (!query) {
    return true;
  }

  return [
    property.title,
    property.city,
    property.locality,
    property.shortDescription,
    property.description,
    property.searchText ?? '',
    ...property.tags,
  ]
    .join(' ')
    .toLowerCase()
    .includes(query);
}

function filterProperties(properties: Property[], filters: ListingFilters) {
  const maxBudget = Number(filters.budget || 0);
  const filtered = properties.filter((property) => {
    const amenityMatch = filters.amenities
      ? property.amenities.some((amenity) => amenity.toLowerCase() === filters.amenities?.toLowerCase())
      : true;

    return (
      matchesText(property, filters.q) &&
      (!filters.city || property.city.toLowerCase().includes(filters.city.toLowerCase())) &&
      (!filters.locality || property.locality.toLowerCase().includes(filters.locality.toLowerCase())) &&
      (!filters.propertyType || property.propertyType === filters.propertyType) &&
      (!filters.listingType || property.listingType === filters.listingType) &&
      (!maxBudget || property.price <= maxBudget) &&
      (!filters.configuration || property.configuration.toLowerCase() === filters.configuration.toLowerCase()) &&
      (!filters.possessionStatus ||
        property.possessionStatus.toLowerCase().includes(filters.possessionStatus.toLowerCase())) &&
      (!filters.furnishing || property.furnishing.toLowerCase().includes(filters.furnishing.toLowerCase())) &&
      (!filters.rera || property.reraApproved) &&
      (!filters.featured || property.featured) &&
      (!filters.verified || property.verified) &&
      amenityMatch
    );
  });

  return filtered.sort((a, b) => {
    if (filters.sort === 'price-asc') {
      return a.price - b.price;
    }
    if (filters.sort === 'price-desc') {
      return b.price - a.price;
    }
    if (filters.sort === 'area-desc') {
      return b.areaSqft - a.areaSqft;
    }
    return Number(b.featured) - Number(a.featured);
  });
}

export function ListingsExplorer({ properties, initialFilters }: ListingsExplorerProps) {
  const router = useRouter();
  const [filters, setFilters] = useState<ListingFilters>(initialFilters);
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const filteredProperties = filterProperties(properties, filters);
  const popularLocations = getPopularLocations(properties, 6);
  const recommendedProperties = getRecommendedProperties(
    properties,
    {
      locality: filters.locality,
      propertyType: filters.propertyType,
      budget: filters.budget,
      q: filters.q,
    },
    3,
  ).filter((property) => !filteredProperties.some((item) => item.slug === property.slug));

  function updateFilter(key: keyof ListingFilters, value: string | boolean) {
    setFilters((current) => ({ ...current, [key]: typeof value === 'boolean' ? (value ? '1' : '') : value }));
  }

  function applyFilters(nextFilters = filters) {
    const params = new URLSearchParams();
    Object.entries(nextFilters).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      }
    });
    router.push(`/listings${params.toString() ? `?${params.toString()}` : ''}`);
    setDrawerOpen(false);
  }

  const filtersPanel = (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-semibold text-estate-ink">Filters</h2>
        <button
          type="button"
          className="grid size-10 place-items-center rounded-full border border-estate-ink/10 lg:hidden"
          aria-label="Close filters"
          onClick={() => setDrawerOpen(false)}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <label className="grid gap-2 text-sm font-bold text-estate-ink">
        Keyword
        <input
          value={filters.q ?? ''}
          onChange={(event) => updateFilter('q', event.target.value)}
          placeholder="Locality, project, builder"
          className="min-h-11 rounded-2xl border border-estate-ink/10 bg-estate-pearl px-4 outline-none focus:border-estate-bronze"
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <label className="grid gap-2 text-sm font-bold text-estate-ink">
          City
          <input
            value={filters.city ?? ''}
            onChange={(event) => updateFilter('city', event.target.value)}
            placeholder="Bengaluru"
            className="min-h-11 rounded-2xl border border-estate-ink/10 bg-estate-pearl px-4 outline-none focus:border-estate-bronze"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-estate-ink">
          Locality
          <input
            value={filters.locality ?? ''}
            onChange={(event) => updateFilter('locality', event.target.value)}
            placeholder="Whitefield"
            className="min-h-11 rounded-2xl border border-estate-ink/10 bg-estate-pearl px-4 outline-none focus:border-estate-bronze"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-bold text-estate-ink">
        Property type
        <select
          value={filters.propertyType ?? ''}
          onChange={(event) => updateFilter('propertyType', event.target.value)}
          className="min-h-11 rounded-2xl border border-estate-ink/10 bg-estate-pearl px-4 outline-none focus:border-estate-bronze"
        >
          <option value="">Any</option>
          {propertyTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-sm font-bold text-estate-ink">
        Listing type
        <select
          value={filters.listingType ?? ''}
          onChange={(event) => updateFilter('listingType', event.target.value)}
          className="min-h-11 rounded-2xl border border-estate-ink/10 bg-estate-pearl px-4 outline-none focus:border-estate-bronze"
        >
          <option value="">Any</option>
          {listingTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-sm font-bold text-estate-ink">
        Max budget
        <select
          value={filters.budget ?? ''}
          onChange={(event) => updateFilter('budget', event.target.value)}
          className="min-h-11 rounded-2xl border border-estate-ink/10 bg-estate-pearl px-4 outline-none focus:border-estate-bronze"
        >
          <option value="">Any</option>
          <option value="7500000">Under Rs. 75 L</option>
          <option value="15000000">Under Rs. 1.5 Cr</option>
          <option value="30000000">Under Rs. 3 Cr</option>
          <option value="50000000">Under Rs. 5 Cr</option>
        </select>
      </label>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <label className="grid gap-2 text-sm font-bold text-estate-ink">
          BHK/configuration
          <input
            value={filters.configuration ?? ''}
            onChange={(event) => updateFilter('configuration', event.target.value)}
            placeholder="3BHK"
            className="min-h-11 rounded-2xl border border-estate-ink/10 bg-estate-pearl px-4 outline-none focus:border-estate-bronze"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-estate-ink">
          Possession
          <input
            value={filters.possessionStatus ?? ''}
            onChange={(event) => updateFilter('possessionStatus', event.target.value)}
            placeholder="Ready"
            className="min-h-11 rounded-2xl border border-estate-ink/10 bg-estate-pearl px-4 outline-none focus:border-estate-bronze"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-bold text-estate-ink">
        Amenities
        <select
          value={filters.amenities ?? ''}
          onChange={(event) => updateFilter('amenities', event.target.value)}
          className="min-h-11 rounded-2xl border border-estate-ink/10 bg-estate-pearl px-4 outline-none focus:border-estate-bronze"
        >
          <option value="">Any</option>
          {amenities.map((amenity) => (
            <option key={amenity} value={amenity}>
              {amenity}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-3 rounded-2xl bg-estate-mist p-4 text-sm font-bold text-estate-ink">
        <label className="flex items-center justify-between gap-3">
          RERA approved
          <input
            type="checkbox"
            checked={Boolean(filters.rera)}
            onChange={(event) => updateFilter('rera', event.target.checked)}
          />
        </label>
        <label className="flex items-center justify-between gap-3">
          Featured only
          <input
            type="checkbox"
            checked={Boolean(filters.featured)}
            onChange={(event) => updateFilter('featured', event.target.checked)}
          />
        </label>
        <label className="flex items-center justify-between gap-3">
          Verified only
          <input
            type="checkbox"
            checked={Boolean(filters.verified)}
            onChange={(event) => updateFilter('verified', event.target.checked)}
          />
        </label>
      </div>

      <Button type="button" onClick={() => applyFilters()} className="w-full">
        <SlidersHorizontal size={17} aria-hidden="true" />
        Apply filters
      </Button>
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <aside className="hidden lg:block">
        <div className="sticky top-28 rounded-[1.5rem] border border-estate-ink/10 bg-white p-5 shadow-[0_18px_60px_rgba(8,17,31,0.08)]">
          {filtersPanel}
        </div>
      </aside>

      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-[1.5rem] border border-estate-ink/10 bg-white p-4">
          <div>
            <p className="text-sm font-bold text-estate-bronze">{filteredProperties.length} curated matches</p>
            <p className="text-sm text-estate-slate">Showing curated inventory with advisory-ready filters.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-estate-ink/10 px-4 text-sm font-bold text-estate-ink lg:hidden"
              onClick={() => setDrawerOpen(true)}
            >
              <Filter size={16} aria-hidden="true" />
              Filters
            </button>
            <select
              value={filters.sort ?? ''}
              onChange={(event) => {
                const next = { ...filters, sort: event.target.value };
                setFilters(next);
                applyFilters(next);
              }}
              className="min-h-10 rounded-full border border-estate-ink/10 bg-white px-4 text-sm font-bold text-estate-ink"
              aria-label="Sort listings"
            >
              <option value="">Featured first</option>
              <option value="price-asc">Price low to high</option>
              <option value="price-desc">Price high to low</option>
              <option value="area-desc">Largest area</option>
            </select>
            <button
              type="button"
              className={`grid size-10 place-items-center rounded-full border border-estate-ink/10 ${
                layout === 'grid' ? 'bg-estate-ink text-white' : 'bg-white text-estate-ink'
              }`}
              aria-label="Grid view"
              onClick={() => setLayout('grid')}
            >
              <Grid2X2 size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`grid size-10 place-items-center rounded-full border border-estate-ink/10 ${
                layout === 'list' ? 'bg-estate-ink text-white' : 'bg-white text-estate-ink'
              }`}
              aria-label="List view"
              onClick={() => setLayout('list')}
            >
              <List size={17} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mb-6 rounded-[1.5rem] border border-estate-ink/10 bg-white p-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-estate-bronze">Popular locations</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {popularLocations.map((location) => (
              <button
                key={`${location.city}-${location.locality}`}
                type="button"
                className="rounded-full bg-estate-mist px-4 py-2 text-sm font-bold text-estate-ink transition hover:bg-estate-gold"
                onClick={() => {
                  const next = { ...filters, city: location.city, locality: location.locality };
                  setFilters(next);
                  applyFilters(next);
                }}
              >
                {location.locality}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6 grid gap-4 rounded-[1.5rem] border border-dashed border-estate-ink/15 bg-white/60 p-4 sm:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="h-20 animate-pulse rounded-2xl bg-estate-mist" />
          ))}
        </div>

        {filteredProperties.length > 0 ? (
          <div className={layout === 'grid' ? 'grid gap-6 md:grid-cols-2' : 'grid gap-6'}>
            {filteredProperties.map((property) => (
              <PropertyCard key={property.slug} property={property} layout={layout} />
            ))}
          </div>
        ) : (
          <div className="rounded-[1.5rem] border border-estate-ink/10 bg-white p-10 text-center">
            <h2 className="font-display text-3xl font-semibold text-estate-ink">No matching properties yet</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-estate-slate">
              Try removing one filter or submit your requirement so the advisory team can shortlist matching
              inventory.
            </p>
            <button
              type="button"
              className="mt-5 rounded-full bg-estate-ink px-5 py-3 text-sm font-bold text-white"
              onClick={() => {
                setFilters({});
                router.push('/listings');
              }}
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="mt-8 rounded-[1.5rem] border border-estate-ink/10 bg-white p-5 text-center text-sm font-semibold text-estate-slate">
          More inventory can be added as fresh verified properties are published.
        </div>

        {recommendedProperties.length > 0 ? (
          <div className="mt-10 rounded-[1.5rem] border border-estate-ink/10 bg-estate-ink p-5 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-estate-gold">Recommended next</p>
            <h2 className="mt-2 font-display text-3xl font-semibold">Properties close to your search intent</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {recommendedProperties.map((property) => (
                <PropertyCard key={property.slug} property={property} />
              ))}
            </div>
          </div>
        ) : null}
      </section>

      {drawerOpen ? (
        <div className="fixed inset-0 z-[70] bg-estate-ink/55 lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-[2rem] bg-white p-5">
            {filtersPanel}
          </div>
        </div>
      ) : null}
    </div>
  );
}
