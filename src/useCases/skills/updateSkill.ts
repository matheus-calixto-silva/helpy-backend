import { prisma } from '@lib/prisma';
import { updateSkillSchema } from '@schemas/skill';
import { Request, Response } from 'express';

export const updateSkill = async (req: Request, res: Response): Promise<Response> => {
  const { skillId } = req.params;

  const parsed = updateSkillSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const skill = await prisma.skill.findUnique({ where: { id: skillId } });
  if (!skill) {
    return res.status(404).json({ error: 'Skill not found' });
  }

  const updated = await prisma.skill.update({
    where: { id: skillId },
    data: parsed.data,
    include: { category: true },
  });
  return res.status(200).json(updated);
};
