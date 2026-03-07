import { prisma } from '@lib/prisma';
import { createCategorySchema } from '@schemas/category';
import { Request, Response } from 'express';

export const createCategory = async (req: Request, res: Response): Promise<Response> => {
  const parsed = createCategorySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const category = await prisma.category.create({ data: parsed.data });
  return res.status(201).json(category);
};
