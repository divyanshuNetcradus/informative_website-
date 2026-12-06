
import { z } from "zod";

export const COUNTRY_CODES = [
  { code: "+44", label: "UK (+44)" },
  { code: "+1", label: "US / CA (+1)" },
  { code: "+91", label: "IN (+91)" },
  { code: "+971", label: "UAE (+971)" },
  { code: "+65", label: "SG (+65)" },
  { code: "+61", label: "AU (+61)" },
  { code: "+49", label: "DE (+49)" },
  { code: "+33", label: "FR (+33)" },
  { code: "+31", label: "NL (+31)" },
  { code: "+41", label: "CH (+41)" },
  { code: "+353", label: "IE (+353)" },
  { code: "+81", label: "JP (+81)" },
] as const;

export const ENQUIRY_TYPES = [
  "Cybersecurity Solutions",
  "ACIS Platform",
  "Net XDR",
  "Net VPN",
  "Net CRM",
  "Security Audit & Compliance",
  "Partnerships",
  "General Enquiry",
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export const contactFormSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, { message: "First name must be at least 2 characters." })
    .max(60, { message: "First name must be under 60 characters." }),
  lastName: z
    .string()
    .trim()
    .min(2, { message: "Last name must be at least 2 characters." })
    .max(60, { message: "Last name must be under 60 characters." }),
  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid business email address." })
    .max(120, { message: "Email address must be under 120 characters." }),
  countryCode: z
    .string()
    .trim()
    .regex(/^\+\d{1,4}$/, { message: "Select a valid country code." }),
  phone: z
    .string()
    .trim()
    .min(6, { message: "Please enter a valid phone number." })
    .max(22, { message: "Phone number must be under 22 characters." })
    .regex(/^[+\d\s().-]{6,22}$/, {
      message: "Please enter a valid phone number.",
    }),
  company: z
    .string()
    .trim()
    .min(2, { message: "Company name must be at least 2 characters." })
    .max(120, { message: "Company name must be under 120 characters." }),
  enquiryType: z
    .string()
    .refine(
      (val): val is EnquiryType =>
        (ENQUIRY_TYPES as readonly string[]).includes(val),
      { message: "Please select an enquiry type." }
    ),
  message: z
    .string()
    .trim()
    .min(10, { message: "Please share at least 10 characters about your requirements." })
    .max(2000, { message: "Message cannot exceed 2000 characters." }),
});

export type ContactFormInput = z.input<typeof contactFormSchema>;
export type ContactFormData = z.output<typeof contactFormSchema>;
