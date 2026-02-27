import { Injectable } from '@nestjs/common';
import { configSchema, Config } from './config.schema';

@Injectable()
export class ConfigService {
  private readonly config: Config;

  constructor() {
    const parsed = configSchema.safeParse(process.env);
    if (!parsed.success) {
      const issues = parsed.error.issues
        .map((i) => `${i.path.join('.')}: ${i.message}`)
        .join('; ');
      throw new Error(`Config validation failed: ${issues}`);
    }
    this.config = parsed.data;
  }

  get<K extends keyof Config>(key: K): Config[K] {
    return this.config[key];
  }

  get isProduction(): boolean {
    return this.config.NODE_ENV === 'production';
  }

  get isDevelopment(): boolean {
    return this.config.NODE_ENV === 'development' || this.config.NODE_ENV === 'local';
  }
}
