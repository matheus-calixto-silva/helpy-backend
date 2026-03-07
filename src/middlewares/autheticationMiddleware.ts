import { NextFunction, Request, Response } from 'express';
import { JwtPayload, verify } from 'jsonwebtoken';

export interface ICustomRequest extends Request {
  token: string | JwtPayload;
}

const secret = process.env.SECRET as string;

const getTokenFrom = (request: Request): string | null => {
  const authorization = request.headers.authorization;
  if (authorization && authorization.toLowerCase().startsWith('bearer ')) {
    return authorization.substring(7);
  }
  return null;
};

const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
  role?: string,
): Response | void => {
  const token = getTokenFrom(req);

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const decoded = verify(token, secret) as { role?: string };

  if (role && decoded.role !== role) {
    return res.status(403).json({ error: `Unauthorized, you are not ${role}` });
  }

  (req as ICustomRequest).token = decoded;
  return next();
};

export const auth = (req: Request, res: Response, next: NextFunction): Response | void => {
  return authenticate(req, res, next);
};

export const authAdmin = (req: Request, res: Response, next: NextFunction): Response | void => {
  return authenticate(req, res, next, 'ADMIN');
};
