import { test, expect } from '../../fixtures/auth.fixture';

test.describe('fixture scope and hooks', () => {
  test.beforeAll(async ({ authToken }) => {
    // beforeAll runs once per worker; can consume worker-scoped fixtures.
    expect(authToken).toBe('worker-scoped-token-123');
  });

  test.beforeEach(async ({ authToken }) => {
    // beforeEach runs before every test in this describe block.
    expect(authToken).toBeTruthy();
  });

  test('worker-scoped token is shared within a worker', async ({
    authToken,
  }) => {
    expect(authToken).toBe('worker-scoped-token-123');
  });

  test.afterAll(async () => {
    // afterAll runs once after all tests in this describe block complete.
  });
});
