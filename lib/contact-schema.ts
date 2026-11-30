import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must be at most 80 characters"),
  email: z.string().trim().email("Invalid email format"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be at most 2000 characters"),
  // Anti-bot honeypot. If filled, the route replies silently before this is used.
  website: z.string().max(0, "Invalid request").optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;