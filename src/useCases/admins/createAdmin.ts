import { genNewPasswordHash } from '@lib/genNewPasswordHash';
import { prisma } from '@lib/prisma';
import { createAdminSchema } from '@schemas/user';
import { Role } from '@prisma/client';
import { Request, Response } from 'express';

export const createAdmin = async (req: Request, res: Response): Promise<Response> => {
  const profilePic = req.file?.filename;

  const parsed = createAdminSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const { password, ...data } = parsed.data;

  const existing = await prisma.user.findFirst({
    where: { OR: [{ username: data.username }, { email: data.email }] },
  });
  if (existing) {
    return res.status(400).json({ error: 'Username or email already in use' });
  }

  const passwordHash = await genNewPasswordHash(password);
  const admin = await prisma.user.create({
    data: { ...data, passwordHash, profilePic, role: Role.ADMIN },
  });

  return res.status(201).json(admin);
};
