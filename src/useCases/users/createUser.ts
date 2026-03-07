import { genNewPasswordHash } from '@lib/genNewPasswordHash';
import { prisma } from '@lib/prisma';
import { createUserSchema } from '@schemas/user';
import { Role } from '@prisma/client';
import { Request, Response } from 'express';

const userInclude = {
  skills: { include: { skill: { include: { category: true } } } },
} as const;

export const createUser = async (req: Request, res: Response): Promise<Response> => {
  const profilePic = req.file?.filename;

  const parsed = createUserSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const { password, ...data } = parsed.data;

  const existing = await prisma.user.findFirst({
    where: { OR: [{ username: data.username }, { email: data.email }] },
  });
  if (existing) {
    return res.status(400).json({ error: 'Username or email already in use' });
  }

  const passwordHash = await genNewPasswordHash(password);
  const skillIds: string[] = Array.isArray(req.body.skillIds) ? req.body.skillIds : [];

  const user = await prisma.user.create({
    data: {
      ...data,
      passwordHash,
      profilePic,
      role: Role.USER,
      skills: {
        create: skillIds.map((skillId) => ({ skillId })),
      },
    },
    include: userInclude,
  });

  return res.status(201).json(user);
};
