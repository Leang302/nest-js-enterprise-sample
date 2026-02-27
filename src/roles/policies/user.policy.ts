import { PolicyHandler } from '../../common/interfaces/policy.interface';
import { JwtPayload } from '../../common/interfaces/jwt-payload.interface';
import { ROLES } from '../constants/roles.constants';

export const canEditUser: PolicyHandler = (user: JwtPayload, request) => {
  if (user.role === ROLES.ADMIN) return true;
  const targetUserId = (request as { params?: { id?: string } }).params?.id;
  return targetUserId === user.sub;
};

export const canDeleteUser: PolicyHandler = (user: JwtPayload) => {
  return user.role === ROLES.ADMIN;
};
