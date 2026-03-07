import { prisma } from '@lib/prisma';
import { Role } from '@prisma/client';
import { Request, Response } from 'express';

export const listAdmins = async (_req: Request, res: Response): Promise<Response> => {
  const admins = await prisma.user.findMany({
    where: { role: Role.ADMIN },
    orderBy: { firstname: 'asc' },
  });

  if (admins.length === 0) {
    return res.status(204).send();
  }

  return res.status(200).json(admins);
};
