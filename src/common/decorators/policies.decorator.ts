import { SetMetadata } from '@nestjs/common';
import { PolicyHandler } from '../interfaces/policy.interface';

export const POLICIES_KEY = 'policies';

export const Policies = (...policies: PolicyHandler[]) => SetMetadata(POLICIES_KEY, policies);
