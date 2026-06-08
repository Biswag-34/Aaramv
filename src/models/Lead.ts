import mongoose, { Schema, type InferSchemaType, type Model } from 'mongoose';

const leadSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, default: '', trim: true, lowercase: true },
    requirementType: { type: String, default: 'property-enquiry' },
    propertyId: { type: Schema.Types.ObjectId, ref: 'Property', default: null },
    budget: { type: String, default: '' },
    preferredLocation: { type: String, default: '' },
    propertyType: { type: String, default: '' },
    message: { type: String, default: '' },
    sourcePage: { type: String, default: '' },
    ctaType: { type: String, default: '' },
    status: {
      type: String,
      enum: ['new', 'contacted', 'qualified', 'closed', 'lost'],
      default: 'new',
      index: true,
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

leadSchema.index({ phone: 1, createdAt: -1 });
leadSchema.index({ sourcePage: 1, ctaType: 1 });

export type LeadDocument = InferSchemaType<typeof leadSchema>;

export const LeadModel: Model<LeadDocument> =
  mongoose.models.Lead ?? mongoose.model<LeadDocument>('Lead', leadSchema);
