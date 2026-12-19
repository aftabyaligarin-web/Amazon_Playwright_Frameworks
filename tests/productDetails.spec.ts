import { test, expect } from '@playwright/test';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { formatProductName } from '../utils/helpers';
import * as http from 'http';

const SEARCH_HTML =
  '<div data-component-type="s-search-result"><h2 a><a href="/dp/iphone-15"><span>iPhone 15 result 1</span></a></h2 a></div>';

const PRODUCT_HTML =
  '<h1 id="productTitle">iPhone 15</h1><button id="add-to-cart-button">Add to Cart</button>';

let server: http.Server;
let port: number;

test.beforeAll(async () => {
  server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    if (req.url === '/dp/iphone-15') {
      res.end(PRODUCT_HTML);
      return;
    }
    res.end(SEARCH_HTML);
  });
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', () => resolve()));
  port = (server.address() as { port: number }).port;
});

test.afterAll(async () => {
  await new Promise<void>(resolve => server.close(() => resolve()));
});

test('Search product and open the first result details page', async ({ page }) => {
  await page.goto(`http://127.0.0.1:${port}/`);

  const searchResultsPage = new SearchResultsPage(page);
  await searchResultsPage.openFirstResult();

  const productDetailsPage = new ProductDetailsPage(page);
  const title = await productDetailsPage.getTitle();

  expect(title.toLowerCase()).toContain(formatProductName('iPhone 15').toLowerCase());
  expect(await productDetailsPage.hasAddToCartButton()).toBe(true);
});
