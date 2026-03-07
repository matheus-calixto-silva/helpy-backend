import { prisma } from '@lib/prisma';
import { Request, Response } from 'express';

export const removeEvent = async (req: Request, res: Response): Promise<Response> => {
  const { ongId, eventId } = req.params;

  const event = await prisma.event.findFirst({ where: { id: eventId, organizationId: ongId } });
  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }

  await prisma.event.delete({ where: { id: eventId } });
  return res.status(204).send();
};
