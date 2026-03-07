import { prisma } from '@lib/prisma';
import { Role } from '@prisma/client';
import { Request, Response } from 'express';

const userInclude = {
  skills: { include: { skill: { include: { category: true } } } },
} as const;

export const listUsers = async (_req: Request, res: Response): Promise<Response> => {
  const users = await prisma.user.findMany({
    where: { role: Role.USER },
    include: userInclude,
    orderBy: { firstname: 'asc' },
  });

  if (users.length === 0) {
    return res.status(204).send();
  }

  return res.status(200).json(users);
};
