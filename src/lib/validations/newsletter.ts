import { z } from "zod";

export const newsletterFormSchema = z.object({
  email: z
    .string()
    .email({ message: "Please provide a valid email address." }),
});

export type NewsletterFormData = z.infer<typeof newsletterFormSchema>;
