import { prisma } from '@lib/prisma';
import { updateUserSkillsSchema } from '@schemas/user';
import { Request, Response } from 'express';

const userInclude = {
  skills: { include: { skill: { include: { category: true } } } },
} as const;

export const updateUserSkills = async (req: Request, res: Response): Promise<Response> => {
  const { userId } = req.params;

  const parsed = updateUserSkillsSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  await prisma.userSkill.deleteMany({ where: { userId } });
  await prisma.userSkill.createMany({
    data: parsed.data.skillIds.map((skillId) => ({ userId, skillId })),
    skipDuplicates: true,
  });

  const updated = await prisma.user.findUnique({ where: { id: userId }, include: userInclude });
  return res.status(200).json(updated);
};
