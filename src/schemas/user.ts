import { z } from 'zod';

const phoneRegex = /^\d{10,11}$/;

const baseUserSchema = z.object({
  firstname: z.string().trim().min(3, 'First name must be at least 3 characters'),
  lastname: z.string().trim().min(3, 'Last name must be at least 3 characters'),
  username: z.string().trim().min(3, 'Username must be at least 3 characters'),
  email: z.string().trim().email('Invalid email address'),
  phone: z.string().trim().regex(phoneRegex, 'Phone must have 10 or 11 digits (numbers only)'),
  profilePic: z.string().trim().optional(),
});

export const createUserSchema = baseUserSchema.extend({
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const updateUserSchema = baseUserSchema.partial().extend({
  password: z.string().min(6, 'Password must be at least 6 characters').optional(),
});

export const createAdminSchema = baseUserSchema.extend({
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const updateAdminSchema = baseUserSchema.partial().extend({
  password: z.string().min(6, 'Password must be at least 6 characters').optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const updateUserSkillsSchema = z.object({
  skillIds: z.array(z.string().cuid()).min(1, 'At least one skill is required'),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type CreateAdminInput = z.infer<typeof createAdminSchema>;
export type UpdateAdminInput = z.infer<typeof updateAdminSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateUserSkillsInput = z.infer<typeof updateUserSkillsSchema>;
