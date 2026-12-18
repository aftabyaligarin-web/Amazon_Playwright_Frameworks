export {};

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      BASE_URL?: string;
      HEADLESS?: string;
      ENV?: string;
      BROWSER?: string;
      LOG_LEVEL?: string;
      API_TIMEOUT?: string;
      UI_TIMEOUT?: string;
      SCREENSHOT_ON_FAILURE?: string;
      VIDEO_ON_FAILURE?: string;
      TRACE_ON_FAILURE?: string;
      AMAZON_USERNAME?: string;
      AMAZON_PASSWORD?: string;
    }
  }
}
