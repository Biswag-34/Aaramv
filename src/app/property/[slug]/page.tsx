import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PropertyExperience } from '@/components/property/property-experience';
import { JsonLd } from '@/components/seo/json-ld';
import { getPropertyBySlug, getPropertyDecisionData, getSimilarProperties, properties } from '@/lib/properties';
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
  const decision = getPropertyDecisionData(property);
  const propertyFaqs = [
    {
      question: 'Can I book a site visit?',
      answer:
        'Yes. Submit an enquiry from the property page and the advisory flow can confirm current details and available visit slots.',
    },
    {
      question: 'Can I request only the price sheet?',
      answer:
        'Yes. Property pages include contextual price-sheet, brochure, site-visit, and callback lead paths without using popups.',
    },
    {
      question: 'Should I verify RERA and pricing?',
      answer:
        'Yes. RERA details, current inventory, floor rise, offers, and payment timelines should be verified before making a booking decision.',
    },
  ];

  return (
    <>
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
      <PropertyExperience property={property} similarProperties={similarProperties} decision={decision} />
    </>
  );
}
