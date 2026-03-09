import { uploadPhoto } from '@lib/uploadPhoto';
import { auth } from '@middlewares/autheticationMiddleware';
import { createEvent } from '@useCases/organizations/createEvent';
import { createOrganization } from '@useCases/organizations/createOrganization';
import { getEventById } from '@useCases/organizations/getEventById';
import { getOrganizationById } from '@useCases/organizations/getOrganizationById';
import { listEventsByOrganization } from '@useCases/organizations/listEventsByOrganization';
import { listOrganizations } from '@useCases/organizations/listOrganizations';
import { removeEvent } from '@useCases/organizations/removeEvent';
import { removeOrganization } from '@useCases/organizations/removeOrganization';
import { updateEvent } from '@useCases/organizations/updateEvent';
import { updateOrganization } from '@useCases/organizations/updateOrganization';
import { Router } from 'express';

export const ongsRouter = Router();

ongsRouter.get('/organizations', auth, (req, res) => {
  /* #swagger.tags = ['Organizations'] */
  /* #swagger.summary = 'List all organizations' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/Organization' } } */
  /* #swagger.responses[204] = { description: 'No organizations found' } */
  listOrganizations(req, res);
});

ongsRouter.post('/organizations', uploadPhoto.single('photo'), (req, res) => {
  /* #swagger.tags = ['Organizations'] */
  /* #swagger.summary = 'Register a new organization' */
  /* #swagger.security = [] */
  /* #swagger.consumes = ['multipart/form-data'] */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/CreateOrganizationBody' }
  } */
  /* #swagger.responses[201] = { schema: { $ref: '#/definitions/Organization' } } */
  /* #swagger.responses[400] = { description: 'Validation error' } */
  /* #swagger.responses[409] = { description: 'Email, username or CNPJ already in use' } */
  createOrganization(req, res);
});

ongsRouter.get('/organizations/:ongId', auth, (req, res) => {
  /* #swagger.tags = ['Organizations'] */
  /* #swagger.summary = 'Get organization by ID' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['ongId'] = { in: 'path', description: 'Organization CUID', required: true, type: 'string' } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/Organization' } } */
  /* #swagger.responses[400] = { description: 'Invalid ID format' } */
  /* #swagger.responses[404] = { description: 'Organization not found' } */
  getOrganizationById(req, res);
});

ongsRouter.put('/organizations/:ongId', auth, (req, res) => {
  /* #swagger.tags = ['Organizations'] */
  /* #swagger.summary = 'Update organization' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['ongId'] = { in: 'path', description: 'Organization CUID', required: true, type: 'string' } */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/UpdateOrganizationBody' }
  } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/Organization' } } */
  /* #swagger.responses[400] = { description: 'Validation error' } */
  /* #swagger.responses[404] = { description: 'Organization not found' } */
  updateOrganization(req, res);
});

ongsRouter.delete('/organizations/:ongId', auth, (req, res) => {
  /* #swagger.tags = ['Organizations'] */
  /* #swagger.summary = 'Delete organization' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['ongId'] = { in: 'path', description: 'Organization CUID', required: true, type: 'string' } */
  /* #swagger.responses[204] = { description: 'Organization deleted' } */
  /* #swagger.responses[404] = { description: 'Organization not found' } */
  removeOrganization(req, res);
});

ongsRouter.get('/organizations/:ongId/events', auth, (req, res) => {
  /* #swagger.tags = ['Events'] */
  /* #swagger.summary = 'List all events of an organization' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['ongId'] = { in: 'path', description: 'Organization CUID', required: true, type: 'string' } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/Event' } } */
  /* #swagger.responses[204] = { description: 'No events found' } */
  /* #swagger.responses[404] = { description: 'Organization not found' } */
  listEventsByOrganization(req, res);
});

ongsRouter.post('/organizations/:ongId/events', auth, uploadPhoto.single('photo'), (req, res) => {
  /* #swagger.tags = ['Events'] */
  /* #swagger.summary = 'Create a new event for an organization' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.consumes = ['multipart/form-data'] */
  /* #swagger.parameters['ongId'] = { in: 'path', description: 'Organization CUID', required: true, type: 'string' } */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/CreateEventBody' }
  } */
  /* #swagger.responses[201] = { schema: { $ref: '#/definitions/Event' } } */
  /* #swagger.responses[400] = { description: 'Validation error' } */
  /* #swagger.responses[403] = { description: 'Max events limit reached' } */
  /* #swagger.responses[404] = { description: 'Organization not found' } */
  createEvent(req, res);
});

ongsRouter.get('/organizations/:ongId/events/:eventId', auth, (req, res) => {
  /* #swagger.tags = ['Events'] */
  /* #swagger.summary = 'Get event by ID' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['ongId'] = { in: 'path', description: 'Organization CUID', required: true, type: 'string' } */
  /* #swagger.parameters['eventId'] = { in: 'path', description: 'Event CUID', required: true, type: 'string' } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/Event' } } */
  /* #swagger.responses[400] = { description: 'Invalid ID format' } */
  /* #swagger.responses[404] = { description: 'Event not found' } */
  getEventById(req, res);
});

ongsRouter.put('/organizations/:ongId/events/:eventId', auth, uploadPhoto.single('photo'), (req, res) => {
  /* #swagger.tags = ['Events'] */
  /* #swagger.summary = 'Update event' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.consumes = ['multipart/form-data'] */
  /* #swagger.parameters['ongId'] = { in: 'path', description: 'Organization CUID', required: true, type: 'string' } */
  /* #swagger.parameters['eventId'] = { in: 'path', description: 'Event CUID', required: true, type: 'string' } */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/UpdateEventBody' }
  } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/Event' } } */
  /* #swagger.responses[400] = { description: 'Validation error' } */
  /* #swagger.responses[404] = { description: 'Event not found' } */
  updateEvent(req, res);
});

ongsRouter.delete('/organizations/:ongId/events/:eventId', auth, (req, res) => {
  /* #swagger.tags = ['Events'] */
  /* #swagger.summary = 'Delete event' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['ongId'] = { in: 'path', description: 'Organization CUID', required: true, type: 'string' } */
  /* #swagger.parameters['eventId'] = { in: 'path', description: 'Event CUID', required: true, type: 'string' } */
  /* #swagger.responses[204] = { description: 'Event deleted' } */
  /* #swagger.responses[404] = { description: 'Event not found' } */
  removeEvent(req, res);
});
