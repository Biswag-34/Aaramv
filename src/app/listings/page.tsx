import { JsonLd } from '@/components/seo/json-ld';
import { Container } from '@/components/ui/container';
import { ListingsExplorer } from '@/components/listings/listings-explorer';
import { properties } from '@/lib/properties';
import { breadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Curated Property Listings in India',
  description:
    'Browse curated apartments, villas, plots, commercial properties, rentals, and new launches with Aaramv.',
  path: '/listings',
  keywords: ['property listings India', 'Bengaluru property listings', 'verified real estate listings'],
});

type ListingsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function normalizeSearchParams(params: Record<string, string | string[] | undefined>) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => [key, Array.isArray(value) ? value[0] : value ?? '']),
  );
}

export default async function ListingsPage({ searchParams }: ListingsPageProps) {
  const resolvedSearchParams = await searchParams;

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Listings', path: '/listings' },
        ])}
      />
      <section className="bg-hero-sheen py-16 text-white sm:py-20">
        <Container>
          <p className="text-xs font-bold uppercase tracking-[0.32em] text-estate-gold">Listings</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-semibold leading-tight sm:text-6xl">
            Curated property matches with filters that respect intent.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/70">
            Search, filter, sort, switch views, and enquire from the property card. Each listing is
            shaped to support a clearer shortlist and faster advisory follow-up.
          </p>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <ListingsExplorer properties={properties} initialFilters={normalizeSearchParams(resolvedSearchParams)} />
        </Container>
      </section>
    </main>
  );
}
