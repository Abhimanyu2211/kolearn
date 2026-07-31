import { z } from "zod";

// Form validation schemas
export const insertLeadSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().min(1, "Company name is required"),
  companySize: z.string().min(1, "Please select company size"),
  phone: z.string().min(1, "Phone number with country code is required"),
});

export const insertContactRequestSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  phone: z.string().optional(),
  businessType: z.string().optional(),
  message: z.string().optional(),
});

export const insertCallBookingSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(1, "Phone number is required"),
  company: z.string().min(1, "Company name is required"),
  revenue: z.string().min(1, "Please select revenue range"),
  timeZone: z.string().min(1, "Please select your timezone"),
  challenges: z.string().min(1, "Please describe your challenges"),
  preferredTime: z.string().optional(),
});

// Type exports
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type InsertContactRequest = z.infer<typeof insertContactRequestSchema>;
export type InsertCallBooking = z.infer<typeof insertCallBookingSchema>;
