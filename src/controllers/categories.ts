import { createCategory } from '@useCases/categories/createCategory';
import { getCategoryById } from '@useCases/categories/getCategoryById';
import { listCategories } from '@useCases/categories/listCategories';
import { removeCategory } from '@useCases/categories/removeCategory';
import { updateCategory } from '@useCases/categories/updateCategory';
import { Router } from 'express';

import { auth, authAdmin } from '@middlewares/autheticationMiddleware';

export const categoriesRouter = Router();

categoriesRouter.get('/categories', auth, (req, res) => {
  /* #swagger.tags = ['Categories'] */
  /* #swagger.summary = 'List all categories' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/Category' } } */
  /* #swagger.responses[204] = { description: 'No categories found' } */
  listCategories(req, res);
});

categoriesRouter.post('/categories', authAdmin, (req, res) => {
  /* #swagger.tags = ['Categories'] */
  /* #swagger.summary = 'Create a new category (admin only)' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/CreateCategoryBody' }
  } */
  /* #swagger.responses[201] = { schema: { $ref: '#/definitions/Category' } } */
  /* #swagger.responses[400] = { description: 'Validation error' } */
  /* #swagger.responses[401] = { description: 'Unauthorized' } */
  /* #swagger.responses[403] = { description: 'Forbidden — admin only' } */
  createCategory(req, res);
});

categoriesRouter.get('/categories/:categoryId', auth, (req, res) => {
  /* #swagger.tags = ['Categories'] */
  /* #swagger.summary = 'Get category by ID' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['categoryId'] = { in: 'path', description: 'Category CUID', required: true, type: 'string' } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/Category' } } */
  /* #swagger.responses[400] = { description: 'Invalid ID format' } */
  /* #swagger.responses[404] = { description: 'Category not found' } */
  getCategoryById(req, res);
});

categoriesRouter.put('/categories/:categoryId', authAdmin, (req, res) => {
  /* #swagger.tags = ['Categories'] */
  /* #swagger.summary = 'Update category (admin only)' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['categoryId'] = { in: 'path', description: 'Category CUID', required: true, type: 'string' } */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/UpdateCategoryBody' }
  } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/Category' } } */
  /* #swagger.responses[400] = { description: 'Validation error' } */
  /* #swagger.responses[404] = { description: 'Category not found' } */
  updateCategory(req, res);
});

categoriesRouter.delete('/categories/:categoryId', authAdmin, (req, res) => {
  /* #swagger.tags = ['Categories'] */
  /* #swagger.summary = 'Delete category (admin only)' */
  /* #swagger.security = [{ bearerAuth: [] }] */
  /* #swagger.parameters['categoryId'] = { in: 'path', description: 'Category CUID', required: true, type: 'string' } */
  /* #swagger.responses[204] = { description: 'Category deleted' } */
  /* #swagger.responses[404] = { description: 'Category not found' } */
  /* #swagger.responses[409] = { description: 'Category has associated skills' } */
  removeCategory(req, res);
});
