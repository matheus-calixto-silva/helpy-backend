import { createSkill } from '@useCases/skills/createSkill';
import { getSkillById } from '@useCases/skills/getSkillById';
import { listSkills } from '@useCases/skills/listSkills';
import { removeSkill } from '@useCases/skills/removeSkill';
import { updateSkill } from '@useCases/skills/updateSkill';
import { Router } from 'express';

import { auth, authAdmin } from '@middlewares/autheticationMiddleware';

export const skillsRouter = Router();

skillsRouter.get('/skills', auth, (req, res) => {
  /* #swagger.tags = ['Skills'] */
  /* #swagger.summary = 'List all skills' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/Skill' } } */
  /* #swagger.responses[204] = { description: 'No skills found' } */
  listSkills(req, res);
});

skillsRouter.post('/skills', authAdmin, (req, res) => {
  /* #swagger.tags = ['Skills'] */
  /* #swagger.summary = 'Create a new skill (admin only)' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/CreateSkillBody' }
  } */
  /* #swagger.responses[201] = { schema: { $ref: '#/definitions/Skill' } } */
  /* #swagger.responses[400] = { description: 'Validation error' } */
  /* #swagger.responses[403] = { description: 'Forbidden — admin only' } */
  createSkill(req, res);
});

skillsRouter.get('/skills/:skillId', auth, (req, res) => {
  /* #swagger.tags = ['Skills'] */
  /* #swagger.summary = 'Get skill by ID' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['skillId'] = { in: 'path', description: 'Skill CUID', required: true, type: 'string' } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/Skill' } } */
  /* #swagger.responses[400] = { description: 'Invalid ID format' } */
  /* #swagger.responses[404] = { description: 'Skill not found' } */
  getSkillById(req, res);
});

skillsRouter.put('/skills/:skillId', authAdmin, (req, res) => {
  /* #swagger.tags = ['Skills'] */
  /* #swagger.summary = 'Update skill (admin only)' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['skillId'] = { in: 'path', description: 'Skill CUID', required: true, type: 'string' } */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/UpdateSkillBody' }
  } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/Skill' } } */
  /* #swagger.responses[400] = { description: 'Validation error' } */
  /* #swagger.responses[404] = { description: 'Skill not found' } */
  updateSkill(req, res);
});

skillsRouter.delete('/skills/:skillId', authAdmin, (req, res) => {
  /* #swagger.tags = ['Skills'] */
  /* #swagger.summary = 'Delete skill (admin only)' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['skillId'] = { in: 'path', description: 'Skill CUID', required: true, type: 'string' } */
  /* #swagger.responses[204] = { description: 'Skill deleted' } */
  /* #swagger.responses[404] = { description: 'Skill not found' } */
  removeSkill(req, res);
});
