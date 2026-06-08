import mongoose, { Schema, type InferSchemaType, type Model } from 'mongoose';

const mediaSchema = new Schema(
  {
    url: { type: String, required: true },
    alt: { type: String, required: true },
    publicId: { type: String, default: '' },
    blurData: { type: String, default: '' },
  },
  { _id: false },
);

const floorPlanSchema = new Schema(
  {
    title: { type: String, default: '' },
    url: { type: String, default: '' },
    areaSqft: { type: Number, default: 0 },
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
    configuration: { type: String, required: true },
    price: { type: Number, required: true, index: true },
    minPrice: { type: Number, default: null },
    maxPrice: { type: Number, default: null },
    priceLabel: { type: String, required: true },
    city: { type: String, required: true, index: true },
    locality: { type: String, required: true, index: true },
    address: { type: String, required: true },
    geo: { type: geoSchema, default: () => ({}) },
    areaSqft: { type: Number, required: true },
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
    reraNumber: { type: String, default: '' },
    reraApproved: { type: Boolean, default: false },
    verified: { type: Boolean, default: false, index: true },
    featured: { type: Boolean, default: false, index: true },
    premium: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ['active', 'inactive', 'sold', 'rented'],
      default: 'active',
    },
    displayStatus: { type: String, default: '' },
    tags: { type: [String], default: [] },
    searchText: { type: String, default: '', index: true },
    embedding: {
      type: [Number],
      default: undefined,
      select: false,
    },
    nearbyLandmarks: { type: [String], default: [] },
    investmentHighlights: { type: [String], default: [] },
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
