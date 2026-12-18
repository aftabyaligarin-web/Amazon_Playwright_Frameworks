import { APIRequestContext, request } from '@playwright/test';
import { TestLogger } from '../utils/logger';
import { config } from '../utils/config';

export class ApiClient {
  private static instance: ApiClient;
  private requestContext?: APIRequestContext;

  private constructor() {}

  static getInstance(): ApiClient {
    if (!ApiClient.instance) {
      ApiClient.instance = new ApiClient();
    }
    return ApiClient.instance;
  }

  async init(): Promise<void> {
    if (!this.requestContext) {
      this.requestContext = await request.newContext({
        baseURL: config.get('baseUrl'),
        timeout: config.get('apiTimeout'),
        extraHTTPHeaders: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AmazonFramework/1.0',
        },
      });
      TestLogger.info('API client initialized');
    }
  }

  async getContext(): Promise<APIRequestContext> {
    if (!this.requestContext) {
      await this.init();
    }
    return this.requestContext!;
  }

  async get(endpoint: string, options?: Record<string, unknown>): Promise<any> {
    const ctx = await this.getContext();
    TestLogger.step(`GET ${endpoint}`);
    const response = await ctx.get(endpoint, options);
    return this.handleResponse(response);
  }

  async post(endpoint: string, data?: any, options?: Record<string, unknown>): Promise<any> {
    const ctx = await this.getContext();
    TestLogger.step(`POST ${endpoint}`);
    const response = await ctx.post(endpoint, { data, ...options });
    return this.handleResponse(response);
  }

  async put(endpoint: string, data?: any, options?: Record<string, unknown>): Promise<any> {
    const ctx = await this.getContext();
    TestLogger.step(`PUT ${endpoint}`);
    const response = await ctx.put(endpoint, { data, ...options });
    return this.handleResponse(response);
  }

  async delete(endpoint: string, options?: Record<string, unknown>): Promise<any> {
    const ctx = await this.getContext();
    TestLogger.step(`DELETE ${endpoint}`);
    const response = await ctx.delete(endpoint, options);
    return this.handleResponse(response);
  }

  private async handleResponse(response: any): Promise<any> {
    const status = response.status();
    const body = await response.json().catch(() => null);

    if (status >= 400) {
      TestLogger.error(`API request failed: ${status}`, { body });
      throw new Error(`API request failed with status ${status}`);
    }

    return body;
  }

  async dispose(): Promise<void> {
    if (this.requestContext) {
      await this.requestContext.dispose();
      this.requestContext = undefined;
      TestLogger.info('API client disposed');
    }
  }
}

export const apiClient = ApiClient.getInstance();
