import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export interface EnvConfig {
  baseUrl: string;
  headless: boolean;
  env: string;
  browser: string;
  logLevel: string;
  apiTimeout: number;
  uiTimeout: number;
  screenshotOnFailure: boolean;
  videoOnFailure: boolean;
  traceOnFailure: boolean;
  username?: string;
  password?: string;
}

class ConfigManager {
  private static instance: ConfigManager;
  private config: EnvConfig;

  private constructor() {
    this.config = this.loadConfig();
  }

  static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  private loadConfig(): EnvConfig {
    return {
      baseUrl: process.env.BASE_URL || 'https://www.amazon.in',
      headless: process.env.HEADLESS !== 'false',
      env: process.env.ENV || 'qa',
      browser: process.env.BROWSER || 'chromium',
      logLevel: process.env.LOG_LEVEL || 'info',
      apiTimeout: parseInt(process.env.API_TIMEOUT || '30000', 10),
      uiTimeout: parseInt(process.env.UI_TIMEOUT || '15000', 10),
      screenshotOnFailure: process.env.SCREENSHOT_ON_FAILURE !== 'false',
      videoOnFailure: process.env.VIDEO_ON_FAILURE !== 'false',
      traceOnFailure: process.env.TRACE_ON_FAILURE !== 'false',
      username: process.env.AMAZON_USERNAME,
      password: process.env.AMAZON_PASSWORD,
    };
  }

  get<K extends keyof EnvConfig>(key: K): EnvConfig[K] {
    return this.config[key];
  }

  getAll(): EnvConfig {
    return { ...this.config };
  }

  isHeadless(): boolean {
    return this.config.headless;
  }

  getBaseUrl(): string {
    return this.config.baseUrl;
  }
}

export const config = ConfigManager.getInstance();
