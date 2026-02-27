import { Config } from './config.schema';
export declare class ConfigService {
    private readonly config;
    constructor();
    get<K extends keyof Config>(key: K): Config[K];
    get isProduction(): boolean;
    get isDevelopment(): boolean;
}
