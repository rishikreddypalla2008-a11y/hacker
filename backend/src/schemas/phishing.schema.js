import { z } from 'zod';

export const phishingAnalyzeSchema = z.object({
  body: z.object({
    message: z.string().min(5, 'Message payload must be at least 5 characters long.'),
    channel: z.enum(['email', 'sms', 'dm']).default('email'),
  }),
});
