import { z } from 'zod';

// CNPJ format: XX.XXX.XXX/XXXX-XX
const cnpjRegex = /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/;
const phoneRegex = /^\d{10,11}$/;

export const createOrganizationSchema = z.object({
  // User fields (creates a User with role=ORGANIZATION)
  firstname: z.string().trim().min(3, 'First name must be at least 3 characters'),
  lastname: z.string().trim().min(3, 'Last name must be at least 3 characters'),
  username: z.string().trim().min(3, 'Username must be at least 3 characters'),
  email: z.string().trim().email('Invalid email address'),
  phone: z.string().trim().regex(phoneRegex, 'Phone must have 10 or 11 digits (numbers only)'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  profilePic: z.string().trim().optional(),
  // Organization-specific fields
  name: z.string().trim().min(3, 'Organization name must be at least 3 characters'),
  address: z.string().trim().min(10, 'Address must be at least 10 characters'),
  cnpj: z.string().trim().regex(cnpjRegex, 'CNPJ must be in format XX.XXX.XXX/XXXX-XX'),
  maxEvents: z.number().int().positive('Max events must be a positive number'),
});

export const updateOrganizationSchema = z.object({
  // User fields
  firstname: z.string().trim().min(3, 'First name must be at least 3 characters').optional(),
  lastname: z.string().trim().min(3, 'Last name must be at least 3 characters').optional(),
  username: z.string().trim().min(3, 'Username must be at least 3 characters').optional(),
  email: z.string().trim().email('Invalid email address').optional(),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Phone must have 10 or 11 digits (numbers only)')
    .optional(),
  password: z.string().min(6, 'Password must be at least 6 characters').optional(),
  profilePic: z.string().trim().optional(),
  // Organization-specific fields
  name: z.string().trim().min(3, 'Organization name must be at least 3 characters').optional(),
  address: z.string().trim().min(10, 'Address must be at least 10 characters').optional(),
  cnpj: z
    .string()
    .trim()
    .regex(cnpjRegex, 'CNPJ must be in format XX.XXX.XXX/XXXX-XX')
    .optional(),
  maxEvents: z.number().int().positive('Max events must be a positive number').optional(),
});

export type CreateOrganizationInput = z.infer<typeof createOrganizationSchema>;
export type UpdateOrganizationInput = z.infer<typeof updateOrganizationSchema>;
