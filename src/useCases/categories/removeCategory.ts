import { prisma } from '@lib/prisma';
import { Request, Response } from 'express';

export const removeCategory = async (req: Request, res: Response): Promise<Response> => {
  const { categoryId } = req.params;

  const category = await prisma.category.findUnique({ where: { id: categoryId } });
  if (!category) {
    return res.status(404).json({ error: 'Category not found' });
  }

  const skillUsingCategory = await prisma.skill.findFirst({ where: { categoryId } });
  if (skillUsingCategory) {
    return res.status(409).json({ error: 'This category is used by one or more skills' });
  }

  await prisma.category.delete({ where: { id: categoryId } });
  return res.status(204).send();
};
