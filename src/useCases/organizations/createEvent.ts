import { prisma } from '@lib/prisma';
import { createEventSchema } from '@schemas/event';
import { Request, Response } from 'express';

const eventInclude = {
  requiredSkills: { include: { skill: { include: { category: true } } } },
  volunteers: { include: { user: true } },
} as const;

export const createEvent = async (req: Request, res: Response): Promise<Response> => {
  const { ongId } = req.params;
  const eventPic = req.file?.filename;

  const parsed = createEventSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const org = await prisma.organization.findUnique({ where: { id: ongId } });
  if (!org) {
    return res.status(404).json({ error: 'Organization not found' });
  }

  const { skillIds, ...eventData } = parsed.data;

  const event = await prisma.event.create({
    data: {
      ...eventData,
      eventPic,
      organizationId: ongId,
      requiredSkills: skillIds?.length
        ? { create: skillIds.map((skillId) => ({ skillId })) }
        : undefined,
    },
    include: eventInclude,
  });

  return res.status(201).json(event);
};
