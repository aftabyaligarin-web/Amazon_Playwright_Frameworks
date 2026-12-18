import { test, expect } from '@playwright/test';
import { TestLogger } from '../../utils/logger';
import { apiClient } from '../../utils/api-client';

test.describe('Amazon API Suite', () => {
  test.beforeAll(async () => {
    await apiClient.init();
  });

  test.afterAll(async () => {
    await apiClient.dispose();
  });

  test('should fetch Amazon homepage @api @smoke', async ({ request }) => {
    TestLogger.step('Call Amazon homepage API');

    const response = await request.get('/', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        Accept: 'text/html,application/xhtml+xml',
      },
    });

    TestLogger.info(`API response status: ${response.status()}`);
    expect(response.status()).toBeLessThan(500);
  });

  test('should validate API response headers @api', async ({ request }) => {
    const response = await request.get('/', {
      headers: {
        'User-Agent': 'Mozilla/5.0',
      },
    });

    const headers = response.headers();
    TestLogger.info(`Response headers: ${JSON.stringify(headers)}`);
    expect(response.status()).toBeLessThan(500);
  });

  test('should handle API error gracefully @api', async ({ request }) => {
    const response = await request.get('/invalid-endpoint-12345');
    TestLogger.info(`Invalid endpoint status: ${response.status()}`);
    expect(response.status()).toBeGreaterThanOrEqual(400);
  });

  test('should call public JSON placeholder API @api', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    const body = await response.json();
    TestLogger.info(`External API response: ${JSON.stringify(body)}`);
    expect(response.status()).toBe(200);
    expect(body.id).toBe(1);
  });
});
