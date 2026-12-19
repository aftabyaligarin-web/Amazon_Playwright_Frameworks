import { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
  constructor(private request: APIRequestContext, private baseUrl: string) {}

  async get(path: string, options = {}): Promise<APIResponse> {
    return this.request.get(`${this.baseUrl}${path}`, options);
  }

  async post(path: string, data: unknown): Promise<APIResponse> {
    return this.request.post(`${this.baseUrl}${path}`, {
      data,
    });
  }

  async put(path: string, data: unknown): Promise<APIResponse> {
    return this.request.put(`${this.baseUrl}${path}`, {
      data,
    });
  }

  async patch(path: string, data: unknown): Promise<APIResponse> {
    return this.request.patch(`${this.baseUrl}${path}`, {
      data,
    });
  }

  async delete(path: string): Promise<APIResponse> {
    return this.request.delete(`${this.baseUrl}${path}`);
  }
}
