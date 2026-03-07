import { genNewPasswordHash } from '@lib/genNewPasswordHash';
import { prisma } from '@lib/prisma';
import { updateAdminSchema } from '@schemas/user';
import { Role } from '@prisma/client';
import { Request, Response } from 'express';

export const updateAdmin = async (req: Request, res: Response): Promise<Response> => {
  const { adminId } = req.params;

  const parsed = updateAdminSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const admin = await prisma.user.findFirst({ where: { id: adminId, role: Role.ADMIN } });
  if (!admin) {
    return res.status(404).json({ error: 'Admin not found' });
  }

  const { password, ...data } = parsed.data;
  const passwordHash = password ? await genNewPasswordHash(password) : undefined;

  const updated = await prisma.user.update({
    where: { id: adminId },
    data: { ...data, ...(passwordHash && { passwordHash }) },
  });

  return res.status(200).json(updated);
};
