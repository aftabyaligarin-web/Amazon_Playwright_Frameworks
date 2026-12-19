import { test, expect } from '@playwright/test';
import * as http from 'http';

let server: http.Server;
let port: number;

test.beforeAll(async () => {
  server = http.createServer((req, res) => {
    if (req.url === '/bearer' && req.headers.authorization === 'Bearer sample-token') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ authenticated: true }));
      return;
    }
    res.writeHead(401, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ authenticated: false }));
  });
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', () => resolve()));
  port = (server.address() as { port: number }).port;
});

test.afterAll(async () => {
  await new Promise<void>(resolve => server.close(() => resolve()));
});

test('API - Auth Validation', async ({ request }) => {
  const response = await request.get(`http://127.0.0.1:${port}/bearer`, {
    headers: { Authorization: 'Bearer sample-token' },
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toHaveProperty('authenticated', true);
});
