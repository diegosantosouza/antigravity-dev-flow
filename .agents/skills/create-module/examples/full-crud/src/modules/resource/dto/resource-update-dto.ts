import { z } from 'zod';
import { ResourceCreateSchema } from './resource-create-dto';

export const ResourceUpdateSchema = ResourceCreateSchema.partial();

export type ResourceUpdateDto = z.infer<typeof ResourceUpdateSchema>;