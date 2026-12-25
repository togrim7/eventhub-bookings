import { test, expect } from '@playwright/test';
import { env } from '../../src/env';
import { LoginPage } from '../../src/pages/LoginPage';

test('user logs in through the UI', async ({ page }) => {
  await new LoginPage(page).login(env.email(), env.password());
  await expect(page).not.toHaveURL(/\/login/);
  await expect(page.getByTestId('nav-bookings')).toBeVisible();
});
