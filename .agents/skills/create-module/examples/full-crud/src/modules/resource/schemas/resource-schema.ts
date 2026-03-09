import { Document, Schema, model } from 'mongoose';
import { Resource } from '../entities/resource';
import paginate from 'mongoose-paginate-v2';
import { PaginateModelInterface } from '@/shared/protocols/paginate-model.interface';

// Helper to clean up JSON output (remove _id if id exists, remove __v)
function toJSON(this: any): object {
  const obj = this.toObject({ getters: true, virtuals: true });
  delete obj.__v;
  delete obj._id;
  return obj;
}

// Interface extending Document AND Domain Entity
export interface ResourceInterface extends Document, Resource {
  id: string;
}

const resourceSchema = new Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    versionKey: false,
  }
);

resourceSchema.methods.toJSON = toJSON;
type PaginateModel = PaginateModelInterface<ResourceInterface>;
resourceSchema.plugin(paginate);

export const ResourceSchema = model<ResourceInterface>(
  'Resource',
  resourceSchema
) as PaginateModel;
