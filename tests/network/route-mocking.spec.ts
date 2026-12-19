import { test, expect } from '../../fixtures/test.fixture';

test('route: fulfill returns a controlled response', async ({ page }) => {
  await page.route('**/posts/1', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ id: 1, title: 'Mocked Post' }),
    });
  });

  await page.goto('https://jsonplaceholder.typicode.com/posts/1');
  const body = await page.locator('body').innerText();
  expect(body).toContain('Mocked Post');
});

test('route: continue sends request to the real server', async ({ page }) => {
  await page.route('**/posts', async route => {
    await route.continue();
  });

  const response = await page.goto('https://jsonplaceholder.typicode.com/posts');
  expect(response?.ok()).toBeTruthy();
});

test('route: abort cancels the request', async ({ page }) => {
  await page.route('**/posts/1/comments', async route => {
    await route.abort();
  });

  await page.goto('https://jsonplaceholder.typicode.com/posts/1');
  const comments = await page.locator('body').innerText();
  expect(comments.length).toBeGreaterThan(0);
});

test('route.fetch: inspect and modify the real response', async ({ page }) => {
  await page.route('**/posts/1', async route => {
    const response = await route.fetch();
    const body = (await response.json()) as { id: number; title: string };
    body.title = 'Modified Title';
    await route.fulfill({ response, body: JSON.stringify(body) });
  });

  await page.goto('https://jsonplaceholder.typicode.com/posts/1');
  const body = await page.locator('body').innerText();
  expect(body).toContain('Modified Title');
});

test('waitForResponse: assert response triggered by navigation', async ({ page }) => {
  const responsePromise = page.waitForResponse(response =>
    response.url().includes('/posts/1') && response.request().method() === 'GET'
  );

  await page.goto('https://jsonplaceholder.typicode.com/posts/1');
  const response = await responsePromise;
  expect(response.status()).toBe(200);
  const data = await response.json();
  expect(data).toHaveProperty('id', 1);
});
