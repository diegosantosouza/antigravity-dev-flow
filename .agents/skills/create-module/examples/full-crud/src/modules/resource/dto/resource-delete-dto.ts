import { z } from 'zod';

export const ResourceDeleteSchema = z.object({
  id: z.string().min(1),
});

export type ResourceDeleteDto = z.infer<typeof ResourceDeleteSchema>;
