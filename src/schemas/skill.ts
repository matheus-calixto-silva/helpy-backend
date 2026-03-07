import { z } from 'zod';

export const createSkillSchema = z.object({
  name: z.string().trim().min(3, 'Name must be at least 3 characters'),
  categoryId: z.string().cuid().optional(),
});

export const updateSkillSchema = createSkillSchema.partial();

export type CreateSkillInput = z.infer<typeof createSkillSchema>;
export type UpdateSkillInput = z.infer<typeof updateSkillSchema>;
