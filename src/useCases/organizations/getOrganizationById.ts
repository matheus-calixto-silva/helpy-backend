import { prisma } from '@lib/prisma';
import { Request, Response } from 'express';

const orgInclude = {
  user: true,
  events: {
    include: {
      requiredSkills: { include: { skill: { include: { category: true } } } },
      volunteers: { include: { user: true } },
    },
  },
} as const;

export const getOrganizationById = async (req: Request, res: Response): Promise<Response> => {
  const { ongId } = req.params;

  const organization = await prisma.organization.findUnique({
    where: { id: ongId },
    include: orgInclude,
  });

  if (!organization) {
    return res.status(404).json({ error: 'Organization not found' });
  }

  return res.status(200).json(organization);
};
