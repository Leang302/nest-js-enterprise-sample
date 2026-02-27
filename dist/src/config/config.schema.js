"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.configSchema = void 0;
const zod_1 = require("zod");
exports.configSchema = zod_1.z.object({
    NODE_ENV: zod_1.z
        .enum(['local', 'development', 'staging', 'production'])
        .default('development'),
    PORT: zod_1.z.coerce.number().default(3000),
    API_PREFIX: zod_1.z.string().default('api'),
    API_VERSION: zod_1.z.string().default('1'),
    DATABASE_URL: zod_1.z.string().min(1, 'DATABASE_URL is required'),
    JWT_SECRET: zod_1.z.string().min(32, 'JWT_SECRET must be at least 32 characters'),
    JWT_EXPIRES_IN: zod_1.z.string().default('15m'),
    JWT_REFRESH_SECRET: zod_1.z
        .string()
        .min(32, 'JWT_REFRESH_SECRET must be at least 32 characters'),
    JWT_REFRESH_EXPIRES_IN: zod_1.z.string().default('7d'),
    REDIS_HOST: zod_1.z.string().default('localhost'),
    REDIS_PORT: zod_1.z.coerce.number().default(6379),
    REDIS_PASSWORD: zod_1.z.string().optional(),
    OAUTH2_GOOGLE_CLIENT_ID: zod_1.z.string().optional(),
    OAUTH2_GOOGLE_CLIENT_SECRET: zod_1.z.string().optional(),
    OAUTH2_CALLBACK_URL: zod_1.z.string().url().optional(),
    RATE_LIMIT_TTL: zod_1.z.coerce.number().default(60),
    RATE_LIMIT_MAX: zod_1.z.coerce.number().default(100),
    REQUEST_SIZE_LIMIT: zod_1.z.string().default('10mb'),
});
//# sourceMappingURL=config.schema.js.map