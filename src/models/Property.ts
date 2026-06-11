import mongoose, { Schema, type InferSchemaType, type Model } from 'mongoose';

const mediaSchema = new Schema(
  {
    url: { type: String, required: true },
    alt: { type: String, required: true },
    type: { type: String, default: 'image' },
    note: { type: String, default: '' },
    publicId: { type: String, default: '' },
    blurData: { type: String, default: '' },
  },
  { _id: false },
);

const floorPlanSchema = new Schema(
  {
    title: { type: String, default: '' },
    configuration: { type: String, default: '' },
    url: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    brochureUrl: { type: String, default: '' },
    areaSqft: { type: Number, default: 0 },
  },
  { _id: false },
);

const propertyProSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    proof: { type: String, default: '' },
  },
  { _id: false },
);

const propertyMetricSchema = new Schema(
  {
    label: { type: String, required: true },
    value: { type: Number, min: 0, max: 100, default: 0 },
    note: { type: String, default: '' },
  },
  { _id: false },
);

const propertyInsightSchema = new Schema(
  {
    label: { type: String, required: true },
    value: { type: String, default: '' },
    note: { type: String, default: '' },
  },
  { _id: false },
);

const paymentMilestoneSchema = new Schema(
  {
    label: { type: String, required: true },
    value: { type: String, default: '' },
    note: { type: String, default: '' },
  },
  { _id: false },
);

const unitVariantSchema = new Schema(
  {
    type: { type: String, default: '' },
    sizeSqft: { type: String, default: '' },
    priceLabel: { type: String, default: '' },
    priceBasis: { type: String, default: '' },
    minAreaSqft: { type: Number, default: 0 },
    maxAreaSqft: { type: Number, default: 0 },
    price: { type: Number, default: 0 },
  },
  { _id: false },
);

const projectSpecificationSchema = new Schema(
  {
    section: { type: String, default: '' },
    description: { type: String, default: '' },
  },
  { _id: false },
);

const projectContentSectionSchema = new Schema(
  {
    section: { type: String, default: '' },
    summary: { type: String, default: '' },
    sourceUrl: { type: String, default: '' },
  },
  { _id: false },
);

const projectAssetSchema = new Schema(
  {
    type: { type: String, default: '' },
    url: { type: String, default: '' },
    note: { type: String, default: '' },
  },
  { _id: false },
);

const localBrochureSchema = new Schema(
  {
    fileName: { type: String, default: '' },
    relativePath: { type: String, default: '' },
    pages: { type: Number, default: 0 },
    extractStatus: { type: String, default: '' },
    textSample: { type: String, default: '' },
    highlights: { type: [String], default: [] },
  },
  { _id: false },
);

const leadMagnetSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    cta: { type: String, default: 'Send details' },
    type: {
      type: String,
      enum: ['price-sheet', 'brochure', 'site-visit', 'callback', 'investment-note'],
      default: 'callback',
    },
  },
  { _id: false },
);

const geoSchema = new Schema(
  {
    latitude: { type: Number, default: null },
    longitude: { type: Number, default: null },
  },
  { _id: false },
);

const propertySchema = new Schema(
  {
    schemaVersion: { type: String, default: '2026-06-11.project.v1' },
    sourceId: { type: String, default: '' },
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true, trim: true },
    description: { type: String, required: true },
    shortDescription: { type: String, required: true },
    listingType: {
      type: String,
      enum: ['buy', 'rent', 'new-launch'],
      required: true,
      index: true,
    },
    propertyType: {
      type: String,
      enum: ['apartment', 'villa', 'plot', 'commercial'],
      required: true,
      index: true,
    },
    category: { type: String, default: '', index: true },
    configuration: { type: String, required: true },
    price: { type: Number, required: true, index: true },
    minPrice: { type: Number, default: null },
    maxPrice: { type: Number, default: null },
    priceLabel: { type: String, required: true },
    priceRangeSummary: { type: String, default: '' },
    city: { type: String, required: true, index: true },
    locality: { type: String, required: true, index: true },
    microMarket: { type: String, default: '', index: true },
    address: { type: String, required: true },
    geo: { type: geoSchema, default: () => ({}) },
    areaSqft: { type: Number, required: true },
    minAreaSqft: { type: Number, default: 0 },
    maxAreaSqft: { type: Number, default: 0 },
    unitSizeRange: { type: String, default: '' },
    carpetAreaSqft: { type: Number, default: null },
    builtUpAreaSqft: { type: Number, default: null },
    landAreaSqft: { type: Number, default: null },
    bedrooms: { type: Number, default: null },
    bathrooms: { type: Number, default: null },
    balconies: { type: Number, default: null },
    parking: { type: Number, default: null },
    floor: { type: Number, default: null },
    totalFloors: { type: Number, default: null },
    possessionStatus: { type: String, required: true },
    possessionDate: { type: Date, default: null },
    furnishing: { type: String, default: '' },
    amenities: { type: [String], default: [] },
    images: { type: [mediaSchema], default: [] },
    heroImage: { type: mediaSchema, required: true },
    gallery: { type: [mediaSchema], default: [] },
    floorPlans: { type: [floorPlanSchema], default: [] },
    brochureUrl: { type: String, default: '' },
    videoUrl: { type: String, default: '' },
    virtualTourUrl: { type: String, default: '' },
    developerName: { type: String, default: '' },
    sourceUrl: { type: String, default: '' },
    pageDate: { type: String, default: '' },
    lastUpdated: { type: String, default: '' },
    views: { type: Number, default: 0 },
    commentCountShown: { type: Number, default: 0 },
    landArea: { type: String, default: '' },
    unitCount: { type: String, default: '' },
    towerCount: { type: String, default: '' },
    floorStructure: { type: String, default: '' },
    openSpace: { type: String, default: '' },
    clubhouse: { type: String, default: '' },
    costComponents: { type: String, default: '' },
    extras: { type: String, default: '' },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    reraNumber: { type: String, default: '' },
    reraApproved: { type: Boolean, default: false },
    verified: { type: Boolean, default: false, index: true },
    featured: { type: Boolean, default: false, index: true },
    premium: { type: Boolean, default: false },
    image: { type: String, default: '' },
    masterPlanImage: { type: String, default: '' },
    status: {
      type: String,
      enum: ['active', 'inactive', 'sold', 'rented'],
      default: 'active',
    },
    displayStatus: { type: String, default: '' },
    projectStatus: { type: String, default: 'active' },
    tags: { type: [String], default: [] },
    searchText: { type: String, default: '', index: true },
    embedding: {
      type: [Number],
      default: undefined,
      select: false,
    },
    nearbyLandmarks: { type: [String], default: [] },
    investmentHighlights: { type: [String], default: [] },
    amenitiesSummary: { type: String, default: '' },
    expertPositives: { type: String, default: '' },
    expertConcerns: { type: String, default: '' },
    builderSnapshot: { type: String, default: '' },
    builderTrackRecord: {
      ongoing: { type: String, default: '' },
      upcoming: { type: String, default: '' },
      completed: { type: String, default: '' },
    },
    notesConflicts: { type: String, default: '' },
    unitVariants: { type: [unitVariantSchema], default: [] },
    specifications: { type: [projectSpecificationSchema], default: [] },
    contentSections: { type: [projectContentSectionSchema], default: [] },
    assets: { type: [projectAssetSchema], default: [] },
    pdfDocuments: { type: [Schema.Types.Mixed], default: [] },
    localBrochure: { type: localBrochureSchema, default: () => ({}) },
    sourceIndex: { type: Schema.Types.Mixed, default: {} },
    heroTagline: { type: String, default: '' },
    cpVerdict: { type: String, default: '' },
    idealFor: { type: [String], default: [] },
    specialPros: { type: [propertyProSchema], default: [] },
    fitScores: { type: [propertyMetricSchema], default: [] },
    marketInsights: { type: [propertyInsightSchema], default: [] },
    locationInsights: { type: [propertyInsightSchema], default: [] },
    paymentPlan: { type: [paymentMilestoneSchema], default: [] },
    leadMagnets: { type: [leadMagnetSchema], default: [] },
    mapEmbedUrl: { type: String, default: '' },
    visitWindows: { type: [String], default: [] },
    priceHistoryNote: { type: String, default: '' },
    seoTitle: { type: String, default: '' },
    seoDescription: { type: String, default: '' },
    seoKeywords: { type: [String], default: [] },
    canonicalUrl: { type: String, default: '' },
  },
  { timestamps: true },
);

propertySchema.index({
  title: 'text',
  locality: 'text',
  city: 'text',
  description: 'text',
  tags: 'text',
  searchText: 'text',
});

export type PropertyDocument = InferSchemaType<typeof propertySchema>;

export const PropertyModel: Model<PropertyDocument> =
  mongoose.models.Property ?? mongoose.model<PropertyDocument>('Property', propertySchema);
