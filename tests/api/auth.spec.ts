import { test, expect } from '@playwright/test';
import { env } from '../../src/env';
import { login } from '../../src/api/eventhubApi';

test('successful login returns a token', async ({ request }) => {
  expect(await login(request)).toBeTruthy();
});

test('wrong password does not return a token', async ({ request }) => {
  const res = await request.post(`${env.apiUrl()}auth/login`, {
    data: { email: env.email(), password: 'wrong-password-123' },
  });
  expect([400, 401]).toContain(res.status());
  expect(await res.text()).not.toContain('"token"');
});

test('bookings are not accessible without a token', async ({ request }) => {
  const res = await request.get(`${env.apiUrl()}bookings`);
  expect(res.status()).toBe(401);
});
