import { prisma } from '@lib/prisma';
import { updateEventSchema } from '@schemas/event';
import { Request, Response } from 'express';

const eventInclude = {
  requiredSkills: { include: { skill: { include: { category: true } } } },
  volunteers: { include: { user: true } },
} as const;

export const updateEvent = async (req: Request, res: Response): Promise<Response> => {
  const { ongId, eventId } = req.params;
  const eventPic = req.file?.filename;

  const parsed = updateEventSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const event = await prisma.event.findFirst({ where: { id: eventId, organizationId: ongId } });
  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }

  const { skillIds, ...eventData } = parsed.data;

  if (skillIds !== undefined) {
    await prisma.eventSkill.deleteMany({ where: { eventId } });
    if (skillIds.length > 0) {
      await prisma.eventSkill.createMany({
        data: skillIds.map((skillId) => ({ eventId, skillId })),
        skipDuplicates: true,
      });
    }
  }

  const updated = await prisma.event.update({
    where: { id: eventId },
    data: { ...eventData, ...(eventPic && { eventPic }) },
    include: eventInclude,
  });

  return res.status(200).json(updated);
};
