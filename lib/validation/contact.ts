import { z } from "zod";

export const contactSchema = z.object({
  company: z.string().max(120).optional(),
  email: z.email("Enter a valid email address."),
  message: z
    .string()
    .min(20, "Message must be at least 20 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
  name: z.string().min(2, "Name must be at least 2 characters.").max(120),
  subject: z.string().min(4, "Subject must be at least 4 characters.").max(160),
  website: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
