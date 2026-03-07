import { env } from '@config/env';
import { genNewPasswordHash } from '@lib/genNewPasswordHash';
import { prisma } from '@lib/prisma';
import { Request, Response } from 'express';
import { verify } from 'jsonwebtoken';

export const resetPassword = async (req: Request, res: Response): Promise<Response> => {
  const { token } = req.params;
  const { password } = req.body;

  if (!token || !password) {
    return res.status(400).json({ error: 'Token and new password are required' });
  }

  const decoded = verify(token, env.secretKey) as { id: string };

  const user = await prisma.user.findUnique({ where: { id: decoded.id } });
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const passwordHash = await genNewPasswordHash(password);
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash } });

  return res.status(200).json({ message: 'Password updated successfully' });
};
