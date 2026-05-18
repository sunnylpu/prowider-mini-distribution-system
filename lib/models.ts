import mongoose, { Schema, Document } from 'mongoose';

export interface IService extends Document {
  serviceId: string;
  name: string;
  createdAt: Date;
}

const ServiceSchema = new Schema<IService>({
  serviceId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export const Service = mongoose.models.Service || mongoose.model<IService>('Service', ServiceSchema);

export interface IProvider extends Document {
  providerId: string;
  name: string;
  quota: number;
  assignedCount: number;
  lastAssignedAt?: Date;
  createdAt: Date;
}

const ProviderSchema = new Schema<IProvider>({
  providerId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  quota: { type: Number, default: 10 },
  assignedCount: { type: Number, default: 0 },
  lastAssignedAt: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

export const Provider = mongoose.models.Provider || mongoose.model<IProvider>('Provider', ProviderSchema);

export interface ILead extends Document {
  leadId: string;
  customerName: string;
  customerPhone: string;
  city: string;
  serviceId: string;
  description: string;
  assignedProviderIds: string[];
  createdAt: Date;
}

const LeadSchema = new Schema<ILead>({
  leadId: { type: String, required: true, unique: true },
  customerName: { type: String, required: true },
  customerPhone: { type: String, required: true },
  city: { type: String, required: true },
  serviceId: { type: String, required: true },
  description: { type: String },
  assignedProviderIds: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
});

// Compound unique index for duplicate prevention
LeadSchema.index({ customerPhone: 1, serviceId: 1 }, { unique: true });

export const Lead = mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);

export interface IAllocationState extends Document {
  serviceId: string;
  index: number;
}

const AllocationStateSchema = new Schema<IAllocationState>({
  serviceId: { type: String, required: true, unique: true },
  index: { type: Number, default: 0 },
});

export const AllocationState = mongoose.models.AllocationState || mongoose.model<IAllocationState>('AllocationState', AllocationStateSchema);

export interface IProcessedWebhook extends Document {
  webhookId: string;
  createdAt: Date;
}

const ProcessedWebhookSchema = new Schema<IProcessedWebhook>({
  webhookId: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
});

export const ProcessedWebhook = mongoose.models.ProcessedWebhook || mongoose.model<IProcessedWebhook>('ProcessedWebhook', ProcessedWebhookSchema);
