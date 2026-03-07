import { prisma } from '@lib/prisma';
import { removePhoto } from '@utils/removePhoto';
import { Role } from '@prisma/client';
import { Request, Response } from 'express';

export const removeAdmin = async (req: Request, res: Response): Promise<Response> => {
  const { adminId } = req.params;

  const admin = await prisma.user.findFirst({ where: { id: adminId, role: Role.ADMIN } });
  if (!admin) {
    return res.status(404).json({ error: 'Admin not found' });
  }

  await prisma.user.delete({ where: { id: adminId } });

  if (admin.profilePic) {
    removePhoto(admin.profilePic);
  }

  return res.status(204).send();
};
