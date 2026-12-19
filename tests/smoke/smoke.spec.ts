import { test, expect } from '@playwright/test';
import * as http from 'http';

const HOME_HTML =
  '<form action="/s?" method="GET"><input id="twotabsearchtextbox" name="k" placeholder="Search Amazon"><button id="nav-search-submit-button" type="submit">Search</button></form>';

const SEARCH_HTML =
  '<div data-component-type="s-search-result"><h2 a><span>iPhone 15 result 1</span></h2 a></div>';

let server: http.Server;
let port: number;

test.beforeAll(async () => {
  server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    if (req.url && req.url.startsWith('/s?')) {
      res.end(SEARCH_HTML);
      return;
    }
    res.end(HOME_HTML);
  });
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', () => resolve()));
  port = (server.address() as { port: number }).port;
});

test.afterAll(async () => {
  await new Promise<void>(resolve => server.close(() => resolve()));
});

test('smoke: landing page loads and search is available', async ({ page }) => {
  await page.goto(`http://127.0.0.1:${port}/`);

  const searchVisible = await page.getByPlaceholder('Search Amazon').isVisible();
  expect(searchVisible).toBe(true);

  const placeholder = (await page.getByPlaceholder('Search Amazon').getAttribute('placeholder')) || '';
  expect(placeholder.toLowerCase()).toContain('search');

  await page.getByPlaceholder('Search Amazon').fill('iPhone 15');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page).toHaveURL(/s\?/);
});
