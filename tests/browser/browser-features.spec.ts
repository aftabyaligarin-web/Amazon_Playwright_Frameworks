import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as http from 'http';

test('popup: waitForEvent captures the new tab before it loads', async ({ page }) => {
  await page.setContent('<a id="open" href="about:blank" target="_blank">Open details</a>');

  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Open details' }).click();
  const popup = await popupPromise;

  await expect(popup).toHaveURL('about:blank');
});

test('iframe: frameLocator scopes locators inside an embedded frame', async ({
  page,
}) => {
  const frameHtml =
    '<form><input id="card" placeholder="Card number"></form>';
  const server = http.createServer((req, res) => {
    if (req.url === '/frame.html') {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(frameHtml);
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<iframe src="/frame.html"></iframe>');
  });
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', () => resolve()));
  const port = (server.address() as { port: number }).port;

  await page.goto(`http://127.0.0.1:${port}/`);

  const frame = page.frameLocator('iframe');
  await frame.locator('#card').fill('4111111111111111');
  expect(await frame.locator('#card').inputValue()).toBe('4111111111111111');

  server.close(() => {});
});

test('dialog: listen before triggering, then accept or dismiss', async ({ page }) => {
  const messages: string[] = [];
  page.once('dialog', async dialog => {
    messages.push(dialog.message());
    await dialog.accept();
  });

  await page.setContent(
    '<button id="delete">Delete</button><script>document.getElementById("delete").onclick=()=>alert("Item deleted")</script>'
  );

  await page.getByRole('button', { name: 'Delete' }).click();
  expect(messages).toContain('Item deleted');
});

test('BrowserContext: cookies, permissions, extra headers, pages', async ({
  page,
}) => {
  const context = page.context();

  await context.addCookies([
    { name: 'session-id', value: 'abc123', domain: 'example.com', path: '/' },
  ]);
  const cookies = await context.cookies();
  expect(cookies.find(c => c.name === 'session-id')).toBeDefined();

  await context.grantPermissions(['clipboard-read']);
  await context.setExtraHTTPHeaders({ 'x-test-run': 'playwright' });
  expect(context.pages().length).toBeGreaterThan(0);
});

test('storageState: save and reload authenticated session snapshot', async ({
  page,
}) => {
  await page.context().addCookies([
    { name: 'auth-token', value: 'token-123', domain: 'example.com', path: '/' },
  ]);
  await page.context().storageState({ path: 'playwright/.auth/user.json' });

  const state = JSON.parse(
    fs.readFileSync('playwright/.auth/user.json', 'utf8')
  );
  expect(state.cookies.some((c: { name: string }) => c.name === 'auth-token')).toBeTruthy();
});

test('file: upload to a file input and download a file', async ({ page }) => {
  await page.setContent(
    '<input id="file" type="file"><a id="dl" href="data:text/plain,hello world" download="sample.txt">download</a>'
  );

  await page.locator('#file').setInputFiles('tests/fixtures/sample.txt');
  expect(await page.locator('#file').inputValue()).toContain('sample.txt');

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'download' }).click();
  const download = await downloadPromise;
  await download.saveAs(`test-results/${download.suggestedFilename()}`);
});
