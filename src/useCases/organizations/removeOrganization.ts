import { prisma } from '@lib/prisma';
import { removePhoto } from '@utils/removePhoto';
import { Request, Response } from 'express';

export const removeOrganization = async (req: Request, res: Response): Promise<Response> => {
  const { ongId } = req.params;

  const org = await prisma.organization.findUnique({
    where: { id: ongId },
    include: { user: true },
  });

  if (!org) {
    return res.status(404).json({ error: 'Organization not found' });
  }

  // Deleting the user cascades to Organization (onDelete: Cascade)
  await prisma.user.delete({ where: { id: org.userId } });

  if (org.user.profilePic) {
    removePhoto(org.user.profilePic);
  }

  return res.status(204).send();
};
