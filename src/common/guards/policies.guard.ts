import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { POLICIES_KEY } from '../decorators/policies.decorator';
import { PolicyHandler } from '../interfaces/policy.interface';

@Injectable()
export class PoliciesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const policyHandlers = this.reflector.getAllAndOverride<PolicyHandler[]>(
      POLICIES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!policyHandlers?.length) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException('Authentication required');
    }

    for (const handler of policyHandlers) {
      const allowed = await handler(user, request);
      if (!allowed) {
        throw new ForbiddenException('Policy check failed');
      }
    }

    return true;
  }
}
