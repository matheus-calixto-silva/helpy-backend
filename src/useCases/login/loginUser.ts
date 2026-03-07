import { env } from '@config/env';
import { prisma } from '@lib/prisma';
import { loginSchema } from '@schemas/user';
import bcrypt from 'bcrypt';
import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';

export const loginUser = async (req: Request, res: Response): Promise<Response> => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const { email, password } = parsed.data;

  const user = await prisma.user.findUnique({ where: { email } });
  const passwordCorrect = user ? await bcrypt.compare(password, user.passwordHash) : false;

  if (!user || !passwordCorrect) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    env.secretKey,
    { expiresIn: '7d' },
  );

  return res.status(200).json({ token, id: user.id, username: user.username, role: user.role });
};
