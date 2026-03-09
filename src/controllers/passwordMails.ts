import { Router } from 'express';

import { resetPassword } from '@useCases/passwordMails/resetPassword';
import { sendResetPasswordEmail } from '@useCases/passwordMails/sendResetPasswordEmail';

export const passwordMailsRouter = Router();

passwordMailsRouter.post('/send-password-email', (req, res) => {
  /* #swagger.tags = ['Auth'] */
  /* #swagger.summary = 'Send password reset email' */
  /* #swagger.security = [] */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/SendResetEmailBody' }
  } */
  /* #swagger.responses[200] = { description: 'Reset email sent successfully' } */
  /* #swagger.responses[400] = { description: 'Email is required' } */
  /* #swagger.responses[404] = { description: 'User not found' } */
  sendResetPasswordEmail(req, res);
});

passwordMailsRouter.post('/reset-password/:token', (req, res) => {
  /* #swagger.tags = ['Auth'] */
  /* #swagger.summary = 'Reset password using token from email' */
  /* #swagger.security = [] */
  /* #swagger.parameters['token'] = { in: 'path', description: 'JWT reset token', required: true, type: 'string' } */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/ResetPasswordBody' }
  } */
  /* #swagger.responses[200] = { description: 'Password updated successfully' } */
  /* #swagger.responses[400] = { description: 'Token and new password are required' } */
  /* #swagger.responses[404] = { description: 'User not found' } */
  resetPassword(req, res);
});
