import { prisma } from '@lib/prisma';
import { Request, Response } from 'express';

const eventInclude = {
  requiredSkills: { include: { skill: { include: { category: true } } } },
  volunteers: { include: { user: true } },
} as const;

export const listEventsByOrganization = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  const { ongId } = req.params;

  const org = await prisma.organization.findUnique({ where: { id: ongId } });
  if (!org) {
    return res.status(404).json({ error: 'Organization not found' });
  }

  const events = await prisma.event.findMany({
    where: { organizationId: ongId },
    include: eventInclude,
    orderBy: { date: 'asc' },
  });

  if (events.length === 0) {
    return res.status(204).send();
  }

  return res.status(200).json(events);
};
