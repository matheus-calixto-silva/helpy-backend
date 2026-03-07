import { prisma } from '@lib/prisma';
import { createSkillSchema } from '@schemas/skill';
import { Request, Response } from 'express';

export const createSkill = async (req: Request, res: Response): Promise<Response> => {
  const parsed = createSkillSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const skill = await prisma.skill.create({
    data: parsed.data,
    include: { category: true },
  });
  return res.status(201).json(skill);
};
