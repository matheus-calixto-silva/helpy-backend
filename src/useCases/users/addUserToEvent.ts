import { prisma } from '@lib/prisma';
import { Request, Response } from 'express';

const eventInclude = {
  requiredSkills: { include: { skill: { include: { category: true } } } },
  volunteers: { include: { user: true } },
} as const;

export const addUserToEvent = async (req: Request, res: Response): Promise<Response> => {
  const { eventId, userId } = req.params;

  const [event, user] = await Promise.all([
    prisma.event.findUnique({ where: { id: eventId }, include: eventInclude }),
    prisma.user.findUnique({ where: { id: userId }, include: { skills: true } }),
  ]);

  if (!event || !user) {
    return res.status(404).json({ error: 'Event or user not found' });
  }

  if (event.volunteers.length >= event.maxVolunteers) {
    return res.status(409).json({ error: 'Event is full' });
  }

  const alreadyRegistered = event.volunteers.some((v) => v.userId === userId);
  if (alreadyRegistered) {
    return res.status(409).json({ error: 'User is already registered for this event' });
  }

  const requiredSkillIds = event.requiredSkills.map((es) => es.skillId);
  const userSkillIds = user.skills.map((us) => us.skillId);
  const hasRequiredSkill =
    requiredSkillIds.length === 0 || userSkillIds.some((id) => requiredSkillIds.includes(id));

  if (!hasRequiredSkill) {
    return res.status(403).json({ error: 'User does not have required skills for this event' });
  }

  await prisma.eventVolunteer.create({ data: { eventId, userId } });

  const updated = await prisma.event.findUnique({ where: { id: eventId }, include: eventInclude });
  return res.status(200).json(updated);
};
