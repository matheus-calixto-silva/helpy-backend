import { genNewPasswordHash } from '@lib/genNewPasswordHash';
import { prisma } from '@lib/prisma';
import { createOrganizationSchema } from '@schemas/organization';
import { Role } from '@prisma/client';
import { Request, Response } from 'express';

export const createOrganization = async (req: Request, res: Response): Promise<Response> => {
  const profilePic = req.file?.filename;

  const parsed = createOrganizationSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const { password, name, address, cnpj, maxEvents, ...userData } = parsed.data;

  const existing = await prisma.user.findFirst({
    where: { OR: [{ username: userData.username }, { email: userData.email }] },
  });
  if (existing) {
    return res.status(400).json({ error: 'Username or email already in use' });
  }

  const existingCnpj = await prisma.organization.findUnique({ where: { cnpj } });
  if (existingCnpj) {
    return res.status(400).json({ error: 'CNPJ already registered' });
  }

  const passwordHash = await genNewPasswordHash(password);

  const organization = await prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: { ...userData, passwordHash, profilePic, role: Role.ORGANIZATION },
    });
    return tx.organization.create({
      data: { userId: user.id, name, address, cnpj, maxEvents },
      include: { user: true },
    });
  });

  return res.status(201).json(organization);
};
