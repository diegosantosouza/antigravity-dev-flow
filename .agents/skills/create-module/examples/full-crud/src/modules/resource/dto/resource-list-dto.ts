import { z } from 'zod';
import { Resource } from '../entities/resource';

export const ResourceListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(10).optional(),
  name: z.string().optional(),
  category: z.string().optional(),
  active: z.union([z.boolean(), z.string().transform((val) => val === 'true')]).optional(),
});

export type ResourceListDto = z.infer<typeof ResourceListSchema>;