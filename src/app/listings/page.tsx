import { JsonLd } from '@/components/seo/json-ld';
import { Container } from '@/components/ui/container';
import { ListingsExplorer } from '@/components/listings/listings-explorer';
import { properties } from '@/lib/properties';
import { breadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Curated Property Listings in India',
  description:
    'Browse curated Bangalore apartments, villas, plots, commercial properties, rentals, and new launches with Aaramv Reality.',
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
      <section className="bg-hero-sheen py-10 text-white sm:py-20">
        <Container>
          <p className="text-xs font-bold uppercase tracking-[0.32em] text-estate-gold">Listings</p>
          <h1 className="mt-3 max-w-4xl font-display text-[2.6rem] font-semibold leading-[1] sm:mt-4 sm:text-6xl">
            Verified properties. Clearer choices.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70 sm:mt-5 sm:text-base sm:leading-8">
            Browse Bangalore homes, villas, plots, and commercial assets with filters that help you
            move faster from search to site visit.
          </p>
        </Container>
      </section>

      <section className="py-7 sm:py-14">
        <Container>
          <ListingsExplorer properties={properties} initialFilters={normalizeSearchParams(resolvedSearchParams)} />
        </Container>
      </section>
    </main>
  );
}
