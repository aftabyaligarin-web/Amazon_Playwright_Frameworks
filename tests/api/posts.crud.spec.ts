import { test, expect } from '../../fixtures/test.fixture';

test.describe('Posts API CRUD', () => {
  test('GET a post', async ({ postsApi }) => {
    const response = await postsApi.getPost(1);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    const body = await response.json();
    expect(body).toHaveProperty('id', 1);
    expect(body.title).toBeTruthy();
  });

  test('POST a post', async ({ postsApi }) => {
    const response = await postsApi.createPost({
      title: 'Test',
      body: 'Sample',
      userId: 1,
    });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toHaveProperty('title', 'Test');
  });

  test('PATCH a post', async ({ postsApi }) => {
    const response = await postsApi.patchPost(1, { title: 'Updated Title' });
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.title).toBe('Updated Title');
  });

  test('DELETE a post', async ({ postsApi }) => {
    const response = await postsApi.deletePost(1);
    expect(response.status()).toBe(200);
  });
});
