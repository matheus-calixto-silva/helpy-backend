import { prisma } from '@lib/prisma';
import { Request, Response } from 'express';

const eventInclude = {
  requiredSkills: { include: { skill: { include: { category: true } } } },
  volunteers: { include: { user: true } },
} as const;

export const getEventById = async (req: Request, res: Response): Promise<Response> => {
  const { eventId } = req.params;

  const event = await prisma.event.findUnique({
    where: { id: eventId },
    include: eventInclude,
  });

  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }

  return res.status(200).json(event);
};
