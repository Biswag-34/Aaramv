export type ListingType = 'buy' | 'rent' | 'new-launch';
export type PropertyType = 'apartment' | 'villa' | 'plot' | 'commercial';

export type Property = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  listingType: ListingType;
  propertyType: PropertyType;
  configuration: string;
  price: number;
  priceLabel: string;
  city: string;
  locality: string;
  address: string;
  areaSqft: number;
  bedrooms?: number;
  bathrooms?: number;
  parking?: number;
  possessionStatus: string;
  furnishing: string;
  status: string;
  reraNumber: string;
  reraApproved: boolean;
  verified: boolean;
  featured: boolean;
  premium: boolean;
  image: string;
  gallery: string[];
  amenities: string[];
  nearbyLandmarks: string[];
  investmentHighlights: string[];
  developerName: string;
  tags: string[];
  searchText?: string;
  embedding?: number[];
};

export const properties: Property[] = [
  {
    slug: 'skyline-residences-whitefield',
    title: 'Skyline Residences',
    shortDescription: 'High-floor residences near the IT corridor with quiet club amenities.',
    description:
      'A polished high-rise community planned for families who want daily convenience, calm interiors, and fast access to Whitefield business districts.',
    listingType: 'buy',
    propertyType: 'apartment',
    configuration: '3BHK',
    price: 18500000,
    priceLabel: 'Rs. 1.85 Cr',
    city: 'Bengaluru',
    locality: 'Whitefield',
    address: 'Whitefield Main Road, Bengaluru',
    areaSqft: 1840,
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    possessionStatus: 'Ready soon',
    furnishing: 'Semi-furnished',
    status: 'New Launch',
    reraNumber: 'PRM/KA/RERA/1251/446/PR/240115/006512',
    reraApproved: true,
    verified: true,
    featured: true,
    premium: true,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Clubhouse', 'Pool', 'Co-working lounge', 'EV charging', 'Gym', 'Kids zone'],
    nearbyLandmarks: ['ITPL - 12 min', 'Kadugodi Metro - 8 min', 'Forum Shantiniketan - 10 min'],
    investmentHighlights: ['Metro-led rental demand', 'Limited premium inventory', 'Strong end-user market'],
    developerName: 'Aureate Urban Homes',
    tags: ['metro', 'it corridor', 'premium', 'family'],
  },
  {
    slug: 'verdant-villas-sarjapur',
    title: 'Verdant Villas',
    shortDescription: 'Low-density villa community with garden courts and private decks.',
    description:
      'A refined villa enclave with generous outdoor spaces, warm materials, and a strong school-and-office catchment around Sarjapur Road.',
    listingType: 'buy',
    propertyType: 'villa',
    configuration: '4BHK',
    price: 32500000,
    priceLabel: 'Rs. 3.25 Cr',
    city: 'Bengaluru',
    locality: 'Sarjapur Road',
    address: 'Off Sarjapur Road, Bengaluru',
    areaSqft: 3120,
    bedrooms: 4,
    bathrooms: 5,
    parking: 2,
    possessionStatus: 'Under construction',
    furnishing: 'Unfurnished',
    status: 'Premium',
    reraNumber: 'PRM/KA/RERA/1251/308/PR/231122/006410',
    reraApproved: true,
    verified: true,
    featured: true,
    premium: true,
    image:
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Private garden', 'Clubhouse', 'Pet park', 'Yoga deck', 'Security', 'Indoor games'],
    nearbyLandmarks: ['Wipro SEZ - 15 min', 'Oakridge School - 12 min', 'RGA Tech Park - 18 min'],
    investmentHighlights: ['Low-density supply', 'Villa rental upside', 'School corridor demand'],
    developerName: 'Natura Living Co.',
    tags: ['villa', 'garden', 'sarjapur', 'luxury'],
  },
  {
    slug: 'atelier-lofts-indiranagar',
    title: 'Atelier Lofts',
    shortDescription: 'Boutique serviced lofts near Indiranagar social and startup corridors.',
    description:
      'Compact premium homes designed for urban professionals who value walkability, hospitality-led services, and strong rental liquidity.',
    listingType: 'rent',
    propertyType: 'apartment',
    configuration: '2BHK',
    price: 95000,
    priceLabel: 'Rs. 95,000/mo',
    city: 'Bengaluru',
    locality: 'Indiranagar',
    address: '12th Main, Indiranagar, Bengaluru',
    areaSqft: 1280,
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    possessionStatus: 'Ready to move',
    furnishing: 'Fully furnished',
    status: 'For Rent',
    reraNumber: 'Rental property - RERA not applicable',
    reraApproved: false,
    verified: true,
    featured: true,
    premium: true,
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Concierge', 'Housekeeping', 'Gym', 'Smart lock', 'Power backup', 'Cafe lounge'],
    nearbyLandmarks: ['100 Feet Road - 3 min', 'Metro Station - 6 min', 'CMH Road - 5 min'],
    investmentHighlights: ['Premium rental tenant pool', 'High walkability', 'Low vacancy locality'],
    developerName: 'Urban Atelier Homes',
    tags: ['rent', 'furnished', 'indiranagar', 'walkable'],
  },
  {
    slug: 'capital-one-commercial-hebbal',
    title: 'Capital One Commercial',
    shortDescription: 'Grade-A commercial suites with expressway visibility and managed leasing.',
    description:
      'Flexible commercial spaces for owner-users and investors looking for North Bengaluru visibility, tenant demand, and professional asset management.',
    listingType: 'buy',
    propertyType: 'commercial',
    configuration: 'Office Suite',
    price: 14200000,
    priceLabel: 'Rs. 1.42 Cr',
    city: 'Bengaluru',
    locality: 'Hebbal',
    address: 'Bellary Road, Hebbal, Bengaluru',
    areaSqft: 1120,
    bathrooms: 1,
    parking: 2,
    possessionStatus: 'Ready to move',
    furnishing: 'Warm shell',
    status: 'Commercial',
    reraNumber: 'PRM/KA/RERA/1251/309/PR/230808/006147',
    reraApproved: true,
    verified: true,
    featured: true,
    premium: false,
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Business lounge', 'Valet', 'Managed leasing', 'CCTV', 'Power backup', 'Cafe'],
    nearbyLandmarks: ['Manyata Tech Park - 10 min', 'Airport Road - 2 min', 'Hebbal Flyover - 5 min'],
    investmentHighlights: ['North Bengaluru growth', 'Corporate leasing demand', 'Visible frontage'],
    developerName: 'Capital Builtspaces',
    tags: ['commercial', 'office', 'hebbal', 'investment'],
  },
  {
    slug: 'orchard-plots-devanahalli',
    title: 'Orchard Plots',
    shortDescription: 'RERA-aware plotted development close to airport growth corridors.',
    description:
      'A planned plotted community with wide internal roads, landscape buffers, and long-term appreciation potential in Devanahalli.',
    listingType: 'new-launch',
    propertyType: 'plot',
    configuration: 'Plot',
    price: 7800000,
    priceLabel: 'Rs. 78 L',
    city: 'Bengaluru',
    locality: 'Devanahalli',
    address: 'Near Airport Road, Devanahalli',
    areaSqft: 1500,
    parking: 0,
    possessionStatus: 'New launch',
    furnishing: 'Not applicable',
    status: 'New Launch',
    reraNumber: 'PRM/KA/RERA/1250/303/PR/240221/006593',
    reraApproved: true,
    verified: true,
    featured: true,
    premium: false,
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Gated layout', 'Wide roads', 'Parks', 'Water lines', 'Security', 'Street lighting'],
    nearbyLandmarks: ['Kempegowda Airport - 18 min', 'KIADB Aerospace Park - 20 min', 'NH 44 - 8 min'],
    investmentHighlights: ['Airport corridor expansion', 'Lower entry ticket', 'Custom home option'],
    developerName: 'Orchard Landmarks',
    tags: ['plot', 'devanahalli', 'new launch', 'airport'],
  },
  {
    slug: 'lakeview-courts-jp-nagar',
    title: 'Lakeview Courts',
    shortDescription: 'Calm south Bengaluru homes with lake-facing decks and mature civic access.',
    description:
      'Spacious residences in an established neighbourhood, suited for families who want quieter streets, parks, retail, and trusted social infrastructure.',
    listingType: 'buy',
    propertyType: 'apartment',
    configuration: '3BHK',
    price: 16800000,
    priceLabel: 'Rs. 1.68 Cr',
    city: 'Bengaluru',
    locality: 'JP Nagar',
    address: '7th Phase, JP Nagar, Bengaluru',
    areaSqft: 1765,
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    possessionStatus: 'Ready to move',
    furnishing: 'Semi-furnished',
    status: 'Ready to Move',
    reraNumber: 'PRM/KA/RERA/1251/310/PR/211215/004612',
    reraApproved: true,
    verified: true,
    featured: true,
    premium: true,
    image:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Lake deck', 'Gym', 'Library', 'Pool', 'Senior plaza', 'Multi-purpose hall'],
    nearbyLandmarks: ['Puttenahalli Lake - 2 min', 'Metro - 9 min', 'Bannerghatta Road - 12 min'],
    investmentHighlights: ['Established micro-market', 'Family rental demand', 'Scarce lake-facing stock'],
    developerName: 'Lakeview Habitat',
    tags: ['ready to move', 'jp nagar', 'lake', 'family'],
  },
  {
    slug: 'terrace-homes-koramangala',
    title: 'Terrace Homes',
    shortDescription: 'Boutique residences with private terrace gardens in a central location.',
    description:
      'A limited collection of homes built for buyers who want privacy, food-and-retail access, and a central Bengaluru address.',
    listingType: 'buy',
    propertyType: 'apartment',
    configuration: '4BHK',
    price: 41000000,
    priceLabel: 'Rs. 4.1 Cr',
    city: 'Bengaluru',
    locality: 'Koramangala',
    address: '3rd Block, Koramangala, Bengaluru',
    areaSqft: 2850,
    bedrooms: 4,
    bathrooms: 4,
    parking: 2,
    possessionStatus: 'Ready to move',
    furnishing: 'Unfurnished',
    status: 'Limited Inventory',
    reraNumber: 'PRM/KA/RERA/1251/446/PR/220601/004952',
    reraApproved: true,
    verified: true,
    featured: false,
    premium: true,
    image:
      'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600566752734-2a0f4c9b2f7d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Private terrace', 'Rooftop lounge', 'Gym', 'Concierge', 'Security', 'Visitor parking'],
    nearbyLandmarks: ['Forum Mall - 8 min', 'Sony World - 5 min', 'Indiranagar - 15 min'],
    investmentHighlights: ['Central location', 'Limited boutique supply', 'High resale liquidity'],
    developerName: 'Atelier Habitat',
    tags: ['koramangala', 'terrace', 'luxury', 'central'],
  },
  {
    slug: 'azure-rentals-hsr-layout',
    title: 'Azure Rentals',
    shortDescription: 'Managed family rental homes with fast access to ORR and startup hubs.',
    description:
      'A professionally managed rental option in HSR Layout with clean handover, strong maintenance, and quick move-in support.',
    listingType: 'rent',
    propertyType: 'apartment',
    configuration: '3BHK',
    price: 82000,
    priceLabel: 'Rs. 82,000/mo',
    city: 'Bengaluru',
    locality: 'HSR Layout',
    address: 'Sector 2, HSR Layout, Bengaluru',
    areaSqft: 1640,
    bedrooms: 3,
    bathrooms: 3,
    parking: 1,
    possessionStatus: 'Ready to move',
    furnishing: 'Semi-furnished',
    status: 'For Rent',
    reraNumber: 'Rental property - RERA not applicable',
    reraApproved: false,
    verified: true,
    featured: false,
    premium: false,
    image:
      'https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752229-250ed79470a5?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Maintenance desk', 'Power backup', 'Security', 'Gym', 'Play area', 'Lift'],
    nearbyLandmarks: ['Agara Lake - 7 min', 'ORR - 8 min', 'HSR BDA Complex - 5 min'],
    investmentHighlights: ['Consistent rental demand', 'Managed tenant support', 'Startup hub access'],
    developerName: 'Azure Managed Homes',
    tags: ['rent', 'hsr', 'family', 'managed'],
  },
  {
    slug: 'palm-grove-estate-yelahanka',
    title: 'Palm Grove Estate',
    shortDescription: 'Estate-style villas with green buffers and north Bengaluru access.',
    description:
      'A premium villa-led gated estate near Yelahanka with larger plots, generous landscaping, and airport-side growth visibility.',
    listingType: 'buy',
    propertyType: 'villa',
    configuration: '5BHK',
    price: 56500000,
    priceLabel: 'Rs. 5.65 Cr',
    city: 'Bengaluru',
    locality: 'Yelahanka',
    address: 'Doddaballapur Main Road, Yelahanka',
    areaSqft: 4680,
    bedrooms: 5,
    bathrooms: 6,
    parking: 3,
    possessionStatus: 'Under construction',
    furnishing: 'Unfurnished',
    status: 'Estate Villa',
    reraNumber: 'PRM/KA/RERA/1251/309/PR/240428/006721',
    reraApproved: true,
    verified: true,
    featured: false,
    premium: true,
    image:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Private lawn', 'Clubhouse', 'Pool', 'Tennis court', 'Security', 'Guest suites'],
    nearbyLandmarks: ['Airport Road - 12 min', 'RMZ Galleria - 15 min', 'Canadian International School - 10 min'],
    investmentHighlights: ['Large land component', 'Airport corridor demand', 'Premium villa scarcity'],
    developerName: 'Palm Grove Estates',
    tags: ['villa', 'yelahanka', 'airport corridor', 'estate'],
  },
  {
    slug: 'harbour-view-offices-bkc-mumbai',
    title: 'Harbour View Offices',
    shortDescription: 'Investor-friendly commercial suites in Mumbai business district.',
    description:
      'Compact premium office inventory for businesses and investors looking at a central Mumbai commercial address with strong tenant demand.',
    listingType: 'buy',
    propertyType: 'commercial',
    configuration: 'Office Suite',
    price: 28500000,
    priceLabel: 'Rs. 2.85 Cr',
    city: 'Mumbai',
    locality: 'BKC',
    address: 'Bandra Kurla Complex, Mumbai',
    areaSqft: 760,
    bathrooms: 1,
    parking: 1,
    possessionStatus: 'Ready to move',
    furnishing: 'Warm shell',
    status: 'Commercial',
    reraNumber: 'P51800051234',
    reraApproved: true,
    verified: true,
    featured: false,
    premium: true,
    image:
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['Business lounge', 'Valet', 'Reception', 'Security', 'Power backup', 'Cafe'],
    nearbyLandmarks: ['Jio World Centre - 5 min', 'BKC Connector - 6 min', 'Kurla Station - 12 min'],
    investmentHighlights: ['Prime commercial catchment', 'Tenant demand depth', 'Central Mumbai liquidity'],
    developerName: 'Harbour Commercial Co.',
    tags: ['commercial', 'mumbai', 'bkc', 'office'],
  },
];

export const featuredProperties = properties.filter((property) => property.featured).slice(0, 6);

export const localities = [
  { name: 'Whitefield', count: 42, note: 'IT corridor homes and metro-led demand' },
  { name: 'Sarjapur Road', count: 38, note: 'Villa, schools, and new-launch inventory' },
  { name: 'Indiranagar', count: 18, note: 'Premium rentals and walkable lifestyle' },
  { name: 'Hebbal', count: 26, note: 'Airport access and commercial growth' },
];

export const propertyCategories = [
  'Apartments',
  'Villas',
  'Plots',
  'Commercial',
  'New Launch',
  'Ready to Move',
];

export function getPropertyBySlug(slug: string) {
  return properties.find((property) => property.slug === slug);
}

export function getSimilarProperties(property: Property) {
  return properties
    .filter(
      (item) =>
        item.slug !== property.slug &&
        (item.locality === property.locality || item.propertyType === property.propertyType),
    )
    .slice(0, 3);
}

export function formatPropertyType(value: PropertyType | ListingType) {
  return value
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}
