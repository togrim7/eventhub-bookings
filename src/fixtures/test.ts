import { test as base, expect } from '@playwright/test';
import { EventHubApi, login } from '../api/eventhubApi';

type Fixtures = {
  token: string;
  api: EventHubApi;
  /** Tests add booking IDs here; they are deleted after the test, even if it fails. */
  cleanup: number[];
};

export const test = base.extend<Fixtures>({
  token: async ({ request }, use) => {
    await use(await login(request));
  },
  api: async ({ request, token }, use) => {
    await use(new EventHubApi(request, token));
  },
  cleanup: async ({ api }, use) => {
    const ids: number[] = [];
    await use(ids);
    for (const id of ids) await api.deleteBooking(id); // 404 is fine if already deleted
  },
});

export { expect };

export const customer = {
  customerName: 'QA Test',
  customerEmail: 'qa.test@example.com',
  customerPhone: '9876543210',
};
