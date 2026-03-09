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

ongsRouter.get('/organizations', auth, listOrganizations);
ongsRouter.post('/organizations', uploadPhoto.single('photo'), createOrganization);
ongsRouter.get('/organizations/:ongId', auth, getOrganizationById);
ongsRouter.put('/organizations/:ongId', auth, updateOrganization);
ongsRouter.delete('/organizations/:ongId', auth, removeOrganization);

ongsRouter.get('/organizations/:ongId/events', auth, listEventsByOrganization);
ongsRouter.post('/organizations/:ongId/events', auth, uploadPhoto.single('photo'), createEvent);
ongsRouter.get('/organizations/:ongId/events/:eventId', auth, getEventById);
ongsRouter.put('/organizations/:ongId/events/:eventId', auth, uploadPhoto.single('photo'), updateEvent);
ongsRouter.delete('/organizations/:ongId/events/:eventId', auth, removeEvent);
