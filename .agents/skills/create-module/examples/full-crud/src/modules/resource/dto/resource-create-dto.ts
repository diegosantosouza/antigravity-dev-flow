import { z } from 'zod';
import { Resource } from '../entities/resource';

export const ResourceCreateSchema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  isActive: z.boolean().optional(),
});

export type ResourceCreateDto = z.infer<typeof ResourceCreateSchema>;
export type ResourceOutputDto = Resource;
