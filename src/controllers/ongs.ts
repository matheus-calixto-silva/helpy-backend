import { Router } from "express";

import { uploadPhoto } from "@lib/uploadPhoto";

import { auth } from "@middlewares/autheticationMiddleware";

import { createEvent } from "@useCases/organizations/createEvent";
import { createOrganization } from "@useCases/organizations/createOrganization";
import { getEventById } from "@useCases/organizations/getEventById";
import { getOrganizationById } from "@useCases/organizations/getOrganizationById";
import { listEventsByOrganization } from "@useCases/organizations/listEventsByOrganization";
import { listOrganizations } from "@useCases/organizations/listOrganizations";
import { removeEvent } from "@useCases/organizations/removeEvent";
import { removeOrganization } from "@useCases/organizations/removeOrganization";
import { updateEvent } from "@useCases/organizations/updateEvent";
import { updateOrganization } from "@useCases/organizations/updateOrganization";

export const ongsRouter = Router();

ongsRouter.get("/ongs", auth, listOrganizations);
ongsRouter.get("/ongs/:ongId", auth, getOrganizationById);
ongsRouter.put("/ongs/:ongId", auth, updateOrganization);
ongsRouter.delete("/ongs/:ongId", auth, removeOrganization);

ongsRouter.get("/ongs/:ongId/events", auth, listEventsByOrganization);
ongsRouter.post(
  "/ongs/:ongId/events",
  auth,
  uploadPhoto.single("photo"),
  createEvent,
);
ongsRouter.get("/ongs/:ongId/events/:eventId", auth, getEventById);
ongsRouter.put(
  "/ongs/:ongId/events/:eventId",
  auth,
  uploadPhoto.single("photo"),
  updateEvent,
);
ongsRouter.delete("/ongs/:ongId/events/:eventId", auth, removeEvent);

ongsRouter.post("/ongs", uploadPhoto.single("photo"), createOrganization);
