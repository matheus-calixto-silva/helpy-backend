import { prisma } from '@lib/prisma';
import { Request, Response } from 'express';

const eventInclude = {
  requiredSkills: { include: { skill: { include: { category: true } } } },
  volunteers: { include: { user: true } },
  organization: true,
} as const;

export const listAllEvents = async (_req: Request, res: Response): Promise<Response> => {
  const events = await prisma.event.findMany({
    include: eventInclude,
    orderBy: { date: 'asc' },
  });

  if (events.length === 0) {
    return res.status(204).send();
  }

  return res.status(200).json(events);
};
