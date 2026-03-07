import { genNewPasswordHash } from '@lib/genNewPasswordHash';
import { prisma } from '@lib/prisma';
import { updateOrganizationSchema } from '@schemas/organization';
import { Request, Response } from 'express';

export const updateOrganization = async (req: Request, res: Response): Promise<Response> => {
  const { ongId } = req.params;

  const parsed = updateOrganizationSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const org = await prisma.organization.findUnique({ where: { id: ongId } });
  if (!org) {
    return res.status(404).json({ error: 'Organization not found' });
  }

  const { password, name, address, cnpj, maxEvents, ...userData } = parsed.data;
  const passwordHash = password ? await genNewPasswordHash(password) : undefined;

  await prisma.$transaction(async (tx) => {
    if (Object.keys(userData).length > 0 || passwordHash) {
      await tx.user.update({
        where: { id: org.userId },
        data: { ...userData, ...(passwordHash && { passwordHash }) },
      });
    }
    if (name !== undefined || address !== undefined || cnpj !== undefined || maxEvents !== undefined) {
      await tx.organization.update({
        where: { id: ongId },
        data: { ...(name && { name }), ...(address && { address }), ...(cnpj && { cnpj }), ...(maxEvents && { maxEvents }) },
      });
    }
  });

  const updated = await prisma.organization.findUnique({
    where: { id: ongId },
    include: { user: true },
  });
  return res.status(200).json(updated);
};
