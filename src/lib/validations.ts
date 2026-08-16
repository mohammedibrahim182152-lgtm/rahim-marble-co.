import { z } from "zod";

const phoneRegex = /^[+]?[0-9\s-]{7,15}$/;

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  phone: z.string().trim().regex(phoneRegex, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email address"),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  product: z.string().trim().max(150).optional().or(z.literal("")),
  quantity: z.string().trim().max(100).optional().or(z.literal("")),
  message: z.string().trim().min(5, "Message must be at least 5 characters").max(2000),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const quotationSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  phone: z.string().trim().regex(phoneRegex, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email address"),
  product: z.string().trim().max(150).optional().or(z.literal("")),
  quantity: z.string().trim().max(100).optional().or(z.literal("")),
  projectType: z.string().trim().max(150).optional().or(z.literal("")),
  location: z.string().trim().max(150).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

export type QuotationInput = z.infer<typeof quotationSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z.string().trim().regex(phoneRegex, "Enter a valid phone number").optional().or(z.literal("")),
  message: z.string().trim().min(5, "Message must be at least 5 characters").max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const quotationStatusSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "QUOTED", "CLOSED"]),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
});

export const productSchema = z.object({
  name: z.string().trim().min(2).max(150),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(150)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers and hyphens only"),
  category: z.string().trim().min(2).max(100),
  shortDesc: z.string().trim().min(5).max(300),
  description: z.string().trim().min(10).max(4000),
  applications: z.array(z.string()).default([]),
  images: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  specifications: z.record(z.string()).optional(),
});

export type ProductInput = z.infer<typeof productSchema>;

export const galleryImageSchema = z.object({
  title: z.string().trim().min(2).max(150),
  category: z.string().trim().min(2).max(100),
  url: z.string().trim().url("Enter a valid image URL"),
  order: z.coerce.number().int().default(0),
});

export const testimonialSchema = z.object({
  name: z.string().trim().min(2).max(100),
  role: z.string().trim().max(150).optional().or(z.literal("")),
  content: z.string().trim().min(5).max(1000),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  featured: z.boolean().default(false),
});

export const PRODUCT_CATEGORIES = [
  "Makrana Marble",
  "Indian Marble",
  "Imported Marble",
  "Onyx",
  "Granite",
  "Stone",
  "Handicraft",
  "Custom Marble Products",
] as const;

export const GALLERY_CATEGORIES = [
  "Marble Slabs",
  "Projects",
  "Interiors",
  "Manufacturing",
  "Handicrafts",
  "Showroom",
] as const;
