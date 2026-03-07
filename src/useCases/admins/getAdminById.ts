import { prisma } from '@lib/prisma';
import { Role } from '@prisma/client';
import { Request, Response } from 'express';

export const getAdminById = async (req: Request, res: Response): Promise<Response> => {
  const { adminId } = req.params;

  const admin = await prisma.user.findFirst({
    where: { id: adminId, role: Role.ADMIN },
  });

  if (!admin) {
    return res.status(404).json({ error: 'Admin not found' });
  }

  return res.status(200).json(admin);
};
