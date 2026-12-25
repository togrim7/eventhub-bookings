import { test, expect, customer } from '../../src/fixtures/test';
import { env } from '../../src/env';
import { BookingPage } from '../../src/pages/BookingPage';
import { LoginPage } from '../../src/pages/LoginPage';

test.beforeEach(async ({ page }) => {
  await new LoginPage(page).login(env.email(), env.password());
  await expect(page.getByTestId('nav-bookings')).toBeVisible();
});

test('create a booking in the UI, verify via API', async ({ page, api, cleanup }) => {
  const booking = await new BookingPage(page).book(await api.findEventId(), customer);
  cleanup.push(booking.id);

  await expect(page.getByText(booking.bookingRef).first()).toBeVisible();
  expect((await api.getBooking(booking.id)).status()).toBe(200);
});

test('delete a booking in the UI (set up via API)', async ({ page, api, cleanup }) => {
  const res = await api.createBooking({ eventId: await api.findEventId(), quantity: 1, ...customer });
  const { data } = await res.json();
  cleanup.push(data.id);

  await new BookingPage(page).cancel(data.id);

  await expect.poll(async () => (await api.getBooking(data.id)).status()).toBe(404);
});