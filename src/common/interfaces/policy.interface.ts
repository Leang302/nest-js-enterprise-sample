import { Request } from 'express';
import { JwtPayload } from './jwt-payload.interface';

export type PolicyHandler = (
  user: JwtPayload,
  request: Request,
) => boolean | Promise<boolean>;
