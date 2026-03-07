import { prisma } from '@lib/prisma';
import { Request, Response } from 'express';

export const getSkillById = async (req: Request, res: Response): Promise<Response> => {
  const { skillId } = req.params;
  const skill = await prisma.skill.findUnique({
    where: { id: skillId },
    include: { category: true },
  });

  if (!skill) {
    return res.status(404).json({ error: 'Skill not found' });
  }

  return res.status(200).json(skill);
};
