import { APIResponse } from '@playwright/test';
import { ApiClient } from '../utils/apiClient';

export class PostsApi {
  constructor(private readonly client: ApiClient) {}

  async getPost(id: number): Promise<APIResponse> {
    return this.client.get(`/posts/${id}`);
  }

  async listPosts(query?: string): Promise<APIResponse> {
    return this.client.get(`/posts${query ?? ''}`);
  }

  async createPost(data: unknown): Promise<APIResponse> {
    return this.client.post('/posts', data);
  }

  async updatePost(id: number, data: unknown): Promise<APIResponse> {
    return this.client.put(`/posts/${id}`, data);
  }

  async patchPost(id: number, data: unknown): Promise<APIResponse> {
    return this.client.patch(`/posts/${id}`, data);
  }

  async deletePost(id: number): Promise<APIResponse> {
    return this.client.delete(`/posts/${id}`);
  }
}
