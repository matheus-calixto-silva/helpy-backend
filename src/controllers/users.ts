import { Router } from 'express';

import { getEventById } from '@useCases/organizations/getEventById';
import { addUserToEvent } from '@useCases/users/addUserToEvent';
import { createUser } from '@useCases/users/createUser';
import { getUserById } from '@useCases/users/getUserById';
import { listAllEvents } from '@useCases/users/listAllEvents';
import { listUsers } from '@useCases/users/listUsers';
import { removeUser } from '@useCases/users/removeUser';
import { updateUser } from '@useCases/users/updateUser';
import { updateUserSkills } from '@useCases/users/updateUserSkills';

import { uploadPhoto } from '@lib/uploadPhoto';
import { auth } from '@middlewares/autheticationMiddleware';

export const usersRouter = Router();

usersRouter.get('/users', auth, (req, res) => {
  /* #swagger.tags = ['Users'] */
  /* #swagger.summary = 'List all users' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/User' } } */
  /* #swagger.responses[204] = { description: 'No users found' } */
  listUsers(req, res);
});

usersRouter.get('/users/events/all', auth, (req, res) => {
  /* #swagger.tags = ['Users'] */
  /* #swagger.summary = 'List all events available to volunteer' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/Event' } } */
  /* #swagger.responses[204] = { description: 'No events found' } */
  listAllEvents(req, res);
});

usersRouter.get('/users/events/:eventId', auth, (req, res) => {
  /* #swagger.tags = ['Users'] */
  /* #swagger.summary = 'Get event details by ID' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['eventId'] = { in: 'path', description: 'Event CUID', required: true, type: 'string' } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/Event' } } */
  /* #swagger.responses[400] = { description: 'Invalid ID format' } */
  /* #swagger.responses[404] = { description: 'Event not found' } */
  getEventById(req, res);
});

usersRouter.post('/users', uploadPhoto.single('photo'), (req, res) => {
  /* #swagger.tags = ['Users'] */
  /* #swagger.summary = 'Register a new user (volunteer)' */
  /* #swagger.security = [] */
  /* #swagger.consumes = ['multipart/form-data'] */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/CreateUserBody' }
  } */
  /* #swagger.responses[201] = { schema: { $ref: '#/definitions/User' } } */
  /* #swagger.responses[400] = { description: 'Validation error' } */
  /* #swagger.responses[409] = { description: 'Email or username already in use' } */
  createUser(req, res);
});

usersRouter.get('/users/:userId', auth, (req, res) => {
  /* #swagger.tags = ['Users'] */
  /* #swagger.summary = 'Get user by ID' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['userId'] = { in: 'path', description: 'User CUID', required: true, type: 'string' } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/User' } } */
  /* #swagger.responses[400] = { description: 'Invalid ID format' } */
  /* #swagger.responses[404] = { description: 'User not found' } */
  getUserById(req, res);
});

usersRouter.put('/users/:userId', auth, (req, res) => {
  /* #swagger.tags = ['Users'] */
  /* #swagger.summary = 'Update user profile' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['userId'] = { in: 'path', description: 'User CUID', required: true, type: 'string' } */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/UpdateUserBody' }
  } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/User' } } */
  /* #swagger.responses[400] = { description: 'Validation error' } */
  /* #swagger.responses[404] = { description: 'User not found' } */
  updateUser(req, res);
});

usersRouter.patch('/users/:userId', auth, (req, res) => {
  /* #swagger.tags = ['Users'] */
  /* #swagger.summary = 'Replace user skill list' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['userId'] = { in: 'path', description: 'User CUID', required: true, type: 'string' } */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/UpdateUserSkillsBody' }
  } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/User' } } */
  /* #swagger.responses[400] = { description: 'Validation error — skillIds required' } */
  /* #swagger.responses[404] = { description: 'User not found' } */
  updateUserSkills(req, res);
});

usersRouter.delete('/users/:userId', auth, (req, res) => {
  /* #swagger.tags = ['Users'] */
  /* #swagger.summary = 'Delete user' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['userId'] = { in: 'path', description: 'User CUID', required: true, type: 'string' } */
  /* #swagger.responses[204] = { description: 'User deleted' } */
  /* #swagger.responses[404] = { description: 'User not found' } */
  removeUser(req, res);
});

usersRouter.patch('/users/:userId/events/:eventId', auth, (req, res) => {
  /* #swagger.tags = ['Users'] */
  /* #swagger.summary = 'Register user as volunteer in an event' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['userId'] = { in: 'path', description: 'User CUID', required: true, type: 'string' } */
  /* #swagger.parameters['eventId'] = { in: 'path', description: 'Event CUID', required: true, type: 'string' } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/Event' } } */
  /* #swagger.responses[400] = { description: 'User already registered or event full' } */
  /* #swagger.responses[404] = { description: 'User or event not found' } */
  addUserToEvent(req, res);
});
