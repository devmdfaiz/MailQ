import { z } from "zod";

export const MailPayloadSchema = z.object({
    to: z.email("Invalid email address"),
    subject: z.string().min(1, "Subject is required"),
    html: z.string().min(1, "HTML content is required"),
    priority: z.enum(["high", "medium", "low"]),
});