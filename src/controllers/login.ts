import { loginUser } from '@useCases/login/loginUser';
import { Router } from 'express';

export const loginRouter = Router();

loginRouter.post('/login', (req, res) => {
  /* #swagger.tags = ['Auth'] */
  /* #swagger.summary = 'Authenticate user and return JWT token' */
  /* #swagger.security = [] */
  /* #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/LoginBody' }
  } */
  /* #swagger.responses[200] = { schema: { $ref: '#/definitions/LoginResponse' } } */
  /* #swagger.responses[400] = { description: 'Missing credentials' } */
  /* #swagger.responses[401] = { description: 'Invalid email or password' } */
  loginUser(req, res);
});
