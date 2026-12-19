import { APIRequestContext, test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ApiClient } from '../utils/apiClient';
import { env } from '../utils/config';
import { PostsApi } from '../api/posts.api';

type MyFixtures = {
  homePage: HomePage;
  apiClient: ApiClient;
  postsApi: PostsApi;
  request: APIRequestContext;
};

export const test = base.extend<MyFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  apiClient: async ({ request }, use) => {
    await use(new ApiClient(request, env.apiBaseUrl));
  },

  postsApi: async ({ apiClient }, use) => {
    await use(new PostsApi(apiClient));
  },
});

export const expect = test.expect;
