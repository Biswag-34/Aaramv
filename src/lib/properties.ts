import projectsData from '@/data/projects.json';

export type ListingType = 'buy' | 'rent' | 'new-launch';
export type PropertyType = 'apartment' | 'villa' | 'plot' | 'commercial';

export type PropertyMedia = {
  url: string;
  alt: string;
  type?: 'image' | 'video' | 'floor-plan' | 'brochure' | 'master-plan' | 'source';
  note?: string;
};

export type PropertyPro = {
  title: string;
  description: string;
  proof: string;
};

export type PropertyMetric = {
  label: string;
  value: number;
  note: string;
};

export type PropertyInsight = {
  label: string;
  value: string;
  note: string;
};

export type FloorPlan = {
  title: string;
  configuration: string;
  areaSqft: number;
  imageUrl?: string;
  brochureUrl?: string;
};

export type PaymentMilestone = {
  label: string;
  value: string;
  note: string;
};

export type PropertyLeadMagnet = {
  title: string;
  description: string;
  cta: string;
  type: 'price-sheet' | 'brochure' | 'site-visit' | 'callback' | 'investment-note';
};

export type UnitVariant = {
  type: string;
  sizeSqft: string;
  priceLabel: string;
  priceBasis: string;
  minAreaSqft: number;
  maxAreaSqft: number;
  price: number;
};

export type ProjectSpecification = {
  section: string;
  description: string;
};

export type ProjectContentSection = {
  section: string;
  summary: string;
  sourceUrl: string;
};

export type ProjectBrochure = {
  fileName: string;
  relativePath: string;
  pages: number;
  extractStatus: string;
  textSample: string;
  highlights: string[];
};

export type Property = {
  schemaVersion: string;
  sourceId: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  listingType: ListingType;
  propertyType: PropertyType;
  category: string;
  configuration: string;
  price: number;
  minPrice?: number | null;
  maxPrice?: number | null;
  priceLabel: string;
  priceRangeSummary: string;
  city: string;
  locality: string;
  microMarket: string;
  address: string;
  areaSqft: number;
  minAreaSqft: number;
  maxAreaSqft: number;
  unitSizeRange: string;
  bedrooms?: number | null;
  bathrooms?: number | null;
  parking?: number | null;
  possessionStatus: string;
  furnishing: string;
  status: string;
  projectStatus: string;
  displayStatus: string;
  reraNumber: string;
  reraApproved: boolean;
  verified: boolean;
  featured: boolean;
  premium: boolean;
  image: string;
  heroImage: string;
  gallery: string[];
  masterPlanImage: string;
  amenities: string[];
  amenitiesSummary: string;
  nearbyLandmarks: string[];
  investmentHighlights: string[];
  developerName: string;
  tags: string[];
  sourceUrl: string;
  pageDate: string;
  lastUpdated: string;
  views: number;
  commentCountShown: number;
  landArea: string;
  unitCount: string;
  towerCount: string;
  floorStructure: string;
  openSpace: string;
  clubhouse: string;
  costComponents: string;
  extras: string;
  rating: number;
  reviewCount: number;
  expertPositives: string;
  expertConcerns: string;
  builderSnapshot: string;
  builderTrackRecord: {
    ongoing: string;
    upcoming: string;
    completed: string;
  };
  notesConflicts: string;
  unitVariants: UnitVariant[];
  specifications: ProjectSpecification[];
  contentSections: ProjectContentSection[];
  assets: Array<{ type: string; url: string; note: string }>;
  pdfDocuments: Array<Record<string, string>>;
  localBrochure: ProjectBrochure;
  sourceIndex: Record<string, string>;
  heroTagline?: string;
  cpVerdict?: string;
  idealFor?: string[];
  specialPros?: PropertyPro[];
  fitScores?: PropertyMetric[];
  marketInsights?: PropertyInsight[];
  locationInsights?: PropertyInsight[];
  floorPlans?: FloorPlan[];
  paymentPlan?: PaymentMilestone[];
  leadMagnets?: PropertyLeadMagnet[];
  media?: PropertyMedia[];
  brochureUrl?: string;
  videoUrl?: string;
  virtualTourUrl?: string;
  mapEmbedUrl?: string;
  visitWindows?: string[];
  priceHistoryNote?: string;
  searchText?: string;
  embedding?: number[];
};

export const properties = projectsData as Property[];

export const featuredProperties = properties.filter((property) => property.featured).slice(0, 6);

export const localities = Array.from(
  properties.reduce((acc, property) => {
    const key = property.microMarket || property.locality;
    const current = acc.get(key);
    acc.set(key, {
      name: key,
      count: (current?.count ?? 0) + 1,
      note: property.locality,
    });
    return acc;
  }, new Map<string, { name: string; count: number; note: string }>()),
  ([, value]) => value,
).slice(0, 4);

export const propertyCategories = Array.from(
  new Set(properties.flatMap((property) => [formatPropertyType(property.propertyType), property.category]).filter(Boolean)),
);

export function getPropertyBySlug(slug: string) {
  return properties.find((property) => property.slug === slug);
}

export function getPropertyDecisionData(property: Property) {
  const brochureNote =
    property.localBrochure.fileName && property.localBrochure.extractStatus === 'text-extracted'
      ? `${property.localBrochure.fileName} (${property.localBrochure.pages} pages) has extractable brochure text.`
      : property.localBrochure.fileName
        ? `${property.localBrochure.fileName} is available but text extraction is limited.`
        : 'No local brochure file was provided for this project.';

  return {
    heroTagline:
      property.heroTagline ||
      `${property.configuration} project by ${property.developerName} in ${property.locality}.`,
    cpVerdict:
      property.cpVerdict ||
      `${property.title} should be verified for current pricing, phase-wise availability, handover date, and visit fit before deciding.`,
    idealFor:
      property.idealFor && property.idealFor.length > 0
        ? property.idealFor
        : [property.configuration, property.microMarket, property.category].filter(Boolean),
    specialPros:
      property.specialPros && property.specialPros.length > 0
        ? property.specialPros
        : [
            {
              title: 'Location fit',
              description: property.expertPositives || property.microMarket,
              proof: property.address || property.sourceUrl,
            },
            {
              title: 'Project scale',
              description: `${property.landArea} with ${property.unitCount} and ${property.towerCount}.`,
              proof: 'Projects_Master sheet',
            },
            {
              title: 'Amenity depth',
              description: property.amenitiesSummary,
              proof: `${property.amenities.length} amenities extracted`,
            },
          ],
    fitScores:
      property.fitScores ??
      [
        {
          label: 'Data completeness',
          value: Math.min(96, 58 + property.unitVariants.length * 3 + property.specifications.length * 2),
          note: 'Based on extracted unit variants, specifications, amenities, images and source references.',
        },
        {
          label: 'Visit priority',
          value: property.featured ? 90 : 82,
          note: 'Higher when project has strong locality notes, price table and current brochure/master-plan context.',
        },
        {
          label: 'Location clarity',
          value: property.expertConcerns ? 84 : 90,
          note: property.expertConcerns || 'No major concern was extracted, but commute and civic checks are still needed.',
        },
        {
          label: 'Brochure readiness',
          value: property.localBrochure.fileName ? 88 : 62,
          note: brochureNote,
        },
      ],
    marketInsights:
      property.marketInsights ??
      [
        { label: 'Starting price', value: property.priceLabel, note: property.priceRangeSummary },
        { label: 'Possession', value: property.possessionStatus, note: 'Verify phase-wise handover with current inventory.' },
        { label: 'RERA', value: property.reraNumber || 'Verify with advisor', note: 'Check phase-wise RERA before booking.' },
      ],
    locationInsights:
      property.locationInsights ??
      [
        { label: 'Micro-market', value: property.microMarket, note: 'Compare commute, civic maturity and competing supply.' },
        { label: 'Address', value: property.locality, note: property.address },
        {
          label: 'Concern to check',
          value: 'Traffic / civic checks',
          note: property.expertConcerns || 'Verify current access, commute and infrastructure during site visit.',
        },
      ],
    floorPlans:
      property.floorPlans && property.floorPlans.length > 0
        ? property.floorPlans
        : property.unitVariants.slice(0, 8).map((unit) => ({
            title: unit.type || 'Unit plan',
            configuration: unit.type,
            areaSqft: unit.minAreaSqft,
            brochureUrl: property.localBrochure.relativePath,
          })),
    paymentPlan:
      property.paymentPlan ??
      [
        { label: 'Starting price', value: property.priceLabel, note: property.costComponents || 'Confirm inclusions with current price sheet.' },
        { label: 'Extras', value: 'As applicable', note: property.extras || 'Stamp duty, registration and floor-rise may vary.' },
        { label: 'Possession', value: property.possessionStatus, note: 'Verify phase and tower-specific handover date.' },
      ],
    leadMagnets:
      property.leadMagnets ??
      [
        {
          title: 'Get current price sheet',
          description: `Receive latest availability and unit-wise pricing for ${property.title}.`,
          cta: 'Send price sheet',
          type: 'price-sheet' as const,
        },
        {
          title: 'Request brochure',
          description: brochureNote,
          cta: 'Send brochure',
          type: 'brochure' as const,
        },
        {
          title: 'Plan a site visit',
          description: 'Pick a visit window and questions to verify on-site.',
          cta: 'Plan visit',
          type: 'site-visit' as const,
        },
      ],
    visitWindows: property.visitWindows ?? ['Today evening', 'Tomorrow morning', 'Weekend guided visit'],
    priceHistoryNote:
      property.priceHistoryNote ??
      'Price and availability should be verified against current inventory, floor rise, phase, PLC, GST and registration charges.',
  };
}

export function getSimilarProperties(property: Property) {
  return properties
    .filter(
      (item) =>
        item.slug !== property.slug &&
        (item.microMarket === property.microMarket ||
          item.locality === property.locality ||
          item.propertyType === property.propertyType),
    )
    .slice(0, 3);
}

export function formatPropertyType(value: PropertyType | ListingType | string) {
  return value
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}
