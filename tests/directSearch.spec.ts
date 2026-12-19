import { test, expect } from '@playwright/test';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import * as http from 'http';

const SEARCH_HTML =
  '<div data-component-type="s-search-result"><h2><a href="/dp/iphone-15"><span>iPhone 15 result 1</span></a></h2></div>';

let server: http.Server;
let port: number;

test.beforeAll(async () => {
  server = http.createServer((_req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(SEARCH_HTML);
  });
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', () => resolve()));
  port = (server.address() as { port: number }).port;
});

test.afterAll(async () => {
  await new Promise<void>(resolve => server.close(() => resolve()));
});

test('Directly open a search results URL and validate the first result', async ({
  page,
}) => {
  await page.goto(`http://127.0.0.1:${port}/`);

  await expect(page).toHaveURL(/127.0.0.1/);

  const searchResultsPage = new SearchResultsPage(page);
  const resultCount = await searchResultsPage.getResultsCount();
  expect(resultCount).toBeGreaterThan(0);

  const firstTitle = await searchResultsPage.getFirstResultTitle();
  expect(firstTitle.toLowerCase()).toContain('iphone');
});
