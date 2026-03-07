import { z } from 'zod';

const ufRegex = /^[A-Z]{2}$/;

export const createEventSchema = z.object({
  name: z.string().trim().min(5, 'Name must be at least 5 characters'),
  description: z.string().trim().min(5, 'Description must be at least 5 characters'),
  date: z.coerce.date(),
  street: z.string().trim().min(1, 'Street is required'),
  city: z.string().trim().min(1, 'City is required'),
  uf: z
    .string()
    .trim()
    .toUpperCase()
    .regex(ufRegex, 'UF must be a 2-letter Brazilian state code'),
  latitude: z.string().trim().min(1, 'Latitude is required'),
  longitude: z.string().trim().min(1, 'Longitude is required'),
  maxVolunteers: z.number().int().positive('Max volunteers must be a positive number'),
  skillIds: z.array(z.string().cuid()).optional(),
});

export const updateEventSchema = createEventSchema.partial();

export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateEventInput = z.infer<typeof updateEventSchema>;
