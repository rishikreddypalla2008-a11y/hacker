import { z } from 'zod';

export const redactionScanSchema = z.object({
  body: z.object({
    prompt: z
      .string()
      .min(10, 'Prompt must be at least 10 characters long.')
      .max(8000, 'Prompt cannot exceed 8000 characters.'),
  }),
});
