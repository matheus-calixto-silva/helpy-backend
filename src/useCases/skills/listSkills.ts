import { prisma } from '@lib/prisma';
import { Request, Response } from 'express';

export const listSkills = async (_req: Request, res: Response): Promise<Response> => {
  const skills = await prisma.skill.findMany({
    include: { category: true },
    orderBy: { name: 'asc' },
  });

  if (skills.length === 0) {
    return res.status(204).send();
  }

  return res.status(200).json(skills);
};
