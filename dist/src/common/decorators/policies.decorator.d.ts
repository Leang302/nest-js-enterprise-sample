import { PolicyHandler } from '../interfaces/policy.interface';
export declare const POLICIES_KEY = "policies";
export declare const Policies: (...policies: PolicyHandler[]) => import("@nestjs/common").CustomDecorator<string>;
