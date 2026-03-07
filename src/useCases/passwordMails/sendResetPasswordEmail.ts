import { env } from '@config/env';
import { prisma } from '@lib/prisma';
import { transporter } from '@lib/nodeMailer';
import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { SendMailOptions } from 'nodemailer';

export const sendResetPasswordEmail = async (req: Request, res: Response): Promise<Response> => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const token = jwt.sign({ id: user.id }, env.secretKey, { expiresIn: '1h' });
  const resetUrl = `http://localhost:${env.port}/reset-password/${token}`;

  const mailOptions: SendMailOptions = {
    to: email,
    subject: 'Redefinição de senha',
    html: `Para redefinir sua senha, clique neste link: <a href="${resetUrl}">${resetUrl}</a>`,
  };

  await transporter.sendMail(mailOptions);

  return res.status(200).json({ message: 'Reset password email sent' });
};
