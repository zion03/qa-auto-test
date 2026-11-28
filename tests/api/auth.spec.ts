import { test, expect } from '../../fixtures';
import { apiAdmin } from '../../test-data/api';

// Spec: specs/api/auth.md
test.describe('Authentication', () => {
  test('AC-AUTH-01: valid credentials return a token', async ({ request }) => {
    const response = await request.post('/auth', { data: apiAdmin });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.token).toEqual(expect.any(String));
    expect(body.token.length).toBeGreaterThan(0);
    expect(body).not.toHaveProperty('reason');
  });

  test('AC-AUTH-02: invalid credentials do not return a token', async ({ request }) => {
    const response = await request.post('/auth', {
      data: { username: apiAdmin.username, password: 'wrong_password' },
    });

    const body = await response.json();
    expect(body).not.toHaveProperty('token');
    expect(body).toEqual({ reason: 'Bad credentials' });
  });
});
