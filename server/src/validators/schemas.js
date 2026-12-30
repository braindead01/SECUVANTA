import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Valid email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const inquirySchema = z.object({
  name: z.string().min(2, 'Name is required').max(100),
  email: z.string().email('Valid email is required'),
  phone: z.string().max(30).optional().default(''),
  company: z.string().max(120).optional().default(''),
  service: z.string().min(2, 'Please select a service'),
  budget: z.string().min(2, 'Please select a budget range'),
  description: z.string().min(10, 'Please describe your project (min 10 chars)').max(2000),
});

export const inquiryStatusSchema = z.object({
  status: z.enum(['New', 'In Review', 'Contacted', 'Closed']),
});

export const projectSchema = z.object({
  title: z.string().min(2).max(120),
  slug: z
    .string()
    .min(2)
    .max(140)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  category: z.string().min(2).max(60),
  summary: z.string().min(10).max(300),
  description: z.string().min(20),
  techStack: z.array(z.string()).default([]),
  liveUrl: z.string().url().or(z.literal('')).optional().default(''),
  githubUrl: z.string().url().or(z.literal('')).optional().default(''),
  imageUrl: z.string().url().or(z.literal('')).optional().default(''),
  featured: z.boolean().optional().default(false),
  isDemo: z.boolean().optional().default(false),
});

export const serviceSchema = z.object({
  title: z.string().min(2).max(100),
  slug: z.string().min(2).max(120).regex(/^[a-z0-9-]+$/),
  description: z.string().min(10).max(500),
  features: z.array(z.string()).default([]),
  icon: z.string().optional().default('Code2'),
  order: z.number().int().optional().default(0),
});
