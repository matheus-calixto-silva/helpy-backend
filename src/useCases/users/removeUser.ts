import { prisma } from '@lib/prisma';
import { removePhoto } from '@utils/removePhoto';
import { Role } from '@prisma/client';
import { Request, Response } from 'express';

export const removeUser = async (req: Request, res: Response): Promise<Response> => {
  const { userId } = req.params;

  const user = await prisma.user.findFirst({ where: { id: userId, role: Role.USER } });
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  await prisma.user.delete({ where: { id: userId } });

  if (user.profilePic) {
    removePhoto(user.profilePic);
  }

  return res.status(204).send();
};
