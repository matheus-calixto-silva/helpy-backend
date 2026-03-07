import { prisma } from '@lib/prisma';
import { updateCategorySchema } from '@schemas/category';
import { Request, Response } from 'express';

export const updateCategory = async (req: Request, res: Response): Promise<Response> => {
  const { categoryId } = req.params;

  const parsed = updateCategorySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const category = await prisma.category.findUnique({ where: { id: categoryId } });
  if (!category) {
    return res.status(404).json({ error: 'Category not found' });
  }

  const updated = await prisma.category.update({ where: { id: categoryId }, data: parsed.data });
  return res.status(200).json(updated);
};
