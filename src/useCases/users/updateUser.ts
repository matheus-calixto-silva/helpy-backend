import { genNewPasswordHash } from '@lib/genNewPasswordHash';
import { prisma } from '@lib/prisma';
import { updateUserSchema } from '@schemas/user';
import { Role } from '@prisma/client';
import { Request, Response } from 'express';

export const updateUser = async (req: Request, res: Response): Promise<Response> => {
  const { userId } = req.params;

  const parsed = updateUserSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const user = await prisma.user.findFirst({ where: { id: userId, role: Role.USER } });
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const { password, ...data } = parsed.data;
  const passwordHash = password ? await genNewPasswordHash(password) : undefined;

  const updated = await prisma.user.update({
    where: { id: userId },
    data: { ...data, ...(passwordHash && { passwordHash }) },
    include: { skills: { include: { skill: { include: { category: true } } } } },
  });

  return res.status(200).json(updated);
};
