import { Strategy } from 'passport-jwt';
import { ConfigService } from '../../config/config.service';
import { Request } from 'express';
import { JwtPayload } from '../../common/interfaces/jwt-payload.interface';
declare const JwtRefreshStrategy_base: new (...args: any[]) => Strategy;
export declare class JwtRefreshStrategy extends JwtRefreshStrategy_base {
    private readonly config;
    constructor(config: ConfigService);
    validate(req: Request, payload: JwtPayload): Promise<JwtPayload & {
        refreshToken: string;
    }>;
}
export {};
