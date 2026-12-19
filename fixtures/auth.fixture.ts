import { test as base } from '@playwright/test';

type AuthFixtures = {
  authToken: string;
};

export const test = base.extend<AuthFixtures>({
  authToken: [
    async ({}, use) => {
      const token = await createToken();
      await use(token);
    },
    { scope: 'worker' } as any,
  ],
});

async function createToken(): Promise<string> {
  return 'worker-scoped-token-123';
}

export const expect = test.expect;
