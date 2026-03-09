import { z } from 'zod';

export const ResourceIdSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
});

export type ResourceIdInput = z.infer<typeof ResourceIdSchema>;
