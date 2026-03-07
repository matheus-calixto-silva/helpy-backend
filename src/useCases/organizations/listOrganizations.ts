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

export const listOrganizations = async (_req: Request, res: Response): Promise<Response> => {
  const organizations = await prisma.organization.findMany({
    include: orgInclude,
    orderBy: { name: 'asc' },
  });

  if (organizations.length === 0) {
    return res.status(204).send();
  }

  return res.status(200).json(organizations);
};
