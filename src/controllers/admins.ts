import { Router } from 'express';

import { createAdmin } from '@useCases/admins/createAdmin';
import { getAdminById } from '@useCases/admins/getAdminById';
import { listAdmins } from '@useCases/admins/listAdmins';
import { removeAdmin } from '@useCases/admins/removeAdmin';
import { updateAdmin } from '@useCases/admins/updateAdmin';

import { uploadPhoto } from '@lib/uploadPhoto';
import { authAdmin } from '@middlewares/autheticationMiddleware';

export const adminsRouter = Router();

adminsRouter.get('/admins', authAdmin, (req, res) => {
  /* #swagger.tags = ['Admins'] */
  /* #swagger.summary = 'List all admins (admin only)' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/User' } } */
  /* #swagger.responses[204] = { description: 'No admins found' } */
  listAdmins(req, res);
});

adminsRouter.post('/admins', authAdmin, uploadPhoto.single('photo'), (req, res) => {
  /* #swagger.tags = ['Admins'] */
  /* #swagger.summary = 'Create a new admin (admin only)' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.consumes = ['multipart/form-data'] */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/CreateAdminBody' }
  } */
  /* #swagger.responses[201] = { schema: { $ref: '#/definitions/User' } } */
  /* #swagger.responses[400] = { description: 'Validation error' } */
  /* #swagger.responses[403] = { description: 'Forbidden — admin only' } */
  /* #swagger.responses[409] = { description: 'Email or username already in use' } */
  createAdmin(req, res);
});

adminsRouter.get('/admins/:adminId', authAdmin, (req, res) => {
  /* #swagger.tags = ['Admins'] */
  /* #swagger.summary = 'Get admin by ID (admin only)' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['adminId'] = { in: 'path', description: 'Admin CUID', required: true, type: 'string' } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/User' } } */
  /* #swagger.responses[400] = { description: 'Invalid ID format' } */
  /* #swagger.responses[404] = { description: 'Admin not found' } */
  getAdminById(req, res);
});

adminsRouter.put('/admins/:adminId', authAdmin, (req, res) => {
  /* #swagger.tags = ['Admins'] */
  /* #swagger.summary = 'Update admin (admin only)' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['adminId'] = { in: 'path', description: 'Admin CUID', required: true, type: 'string' } */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/UpdateAdminBody' }
  } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/User' } } */
  /* #swagger.responses[400] = { description: 'Validation error' } */
  /* #swagger.responses[404] = { description: 'Admin not found' } */
  updateAdmin(req, res);
});

adminsRouter.delete('/admins/:adminId', authAdmin, (req, res) => {
  /* #swagger.tags = ['Admins'] */
  /* #swagger.summary = 'Delete admin (admin only)' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['adminId'] = { in: 'path', description: 'Admin CUID', required: true, type: 'string' } */
  /* #swagger.responses[204] = { description: 'Admin deleted' } */
  /* #swagger.responses[404] = { description: 'Admin not found' } */
  removeAdmin(req, res);
});
