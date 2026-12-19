import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(100),
  email: z.string().trim().email('Enter a valid email address').max(140),
  projectType: z.enum(['Full-Stack Build', 'AI / Agents', 'Research / Collab', 'Internship / Role', 'Other']),
  budget: z.string().trim().max(60).optional(),
  message: z.string().trim().min(15, 'Share at least a sentence (15+ chars)').max(2000),
  companyWebsite: z.string().max(0).optional(), // honeypot
});

export type ContactFormValues = z.infer<typeof contactSchema>;
