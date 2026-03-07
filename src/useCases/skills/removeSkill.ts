import { prisma } from '@lib/prisma';
import { Request, Response } from 'express';

export const removeSkill = async (req: Request, res: Response): Promise<Response> => {
  const { skillId } = req.params;

  const skill = await prisma.skill.findUnique({ where: { id: skillId } });
  if (!skill) {
    return res.status(404).json({ error: 'Skill not found' });
  }

  await prisma.skill.delete({ where: { id: skillId } });
  return res.status(204).send();
};
