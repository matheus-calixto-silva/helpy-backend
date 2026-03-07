import { prisma } from '@lib/prisma';
import { Role } from '@prisma/client';
import { Request, Response } from 'express';

const userInclude = {
  skills: { include: { skill: { include: { category: true } } } },
} as const;

export const getUserById = async (req: Request, res: Response): Promise<Response> => {
  const { userId } = req.params;

  const user = await prisma.user.findFirst({
    where: { id: userId, role: Role.USER },
    include: userInclude,
  });

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  return res.status(200).json(user);
};
