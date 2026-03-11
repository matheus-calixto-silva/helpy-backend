import { prisma } from '@lib/prisma';
import { Request, Response } from 'express';

export const getCategoryById = async (req: Request, res: Response): Promise<Response> => {
  const { categoryId } = req.params;
  const category = await prisma.category.findUnique({ where: { id: categoryId }, include: { skills: true } });

  if (!category) {
    return res.status(404).json({ error: 'Category not found' });
  }

  return res.status(200).json(category);
};
