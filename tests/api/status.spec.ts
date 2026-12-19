import { test, expect } from '@playwright/test';
import * as http from 'http';

let server: http.Server;
let port: number;

test.beforeAll(async () => {
  server = http.createServer((req, res) => {
    if (req.url === '/status/418') {
      res.writeHead(418, { 'Content-Type': 'text/plain' });
      res.end("I'm a teapot");
      return;
    }
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('not found');
  });
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', () => resolve()));
  port = (server.address() as { port: number }).port;
});

test.afterAll(async () => {
  await new Promise<void>(resolve => server.close(() => resolve()));
});

test('API - Status Code Validation', async ({ request }) => {
  const response = await request.get(`http://127.0.0.1:${port}/status/418`);
  expect(response.status()).toBe(418);
});
