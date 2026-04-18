import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string()
    .min(2, "Name must be at least 2 characters")
    .regex(/^[a-zA-Z\s\-]+$/, "Name contains invalid characters"),
  email: z.string().email("Invalid email format"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000, "Message is too long"),
  honeypot: z.string().max(0, "Invalid field"),
  timestamp: z.number().int(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
