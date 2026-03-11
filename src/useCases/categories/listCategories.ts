import { prisma } from '@lib/prisma';
import { Request, Response } from 'express';

export const listCategories = async (_req: Request, res: Response): Promise<Response> => {
  const categories = await prisma.category.findMany({ include: { skills: true }, orderBy: { name: 'asc' } });

  if (categories.length === 0) {
    return res.status(204).send();
  }

  return res.status(200).json(categories);
};
