import { test, expect, customer } from '../../src/fixtures/test';

test('create, read and delete a booking', async ({ api, cleanup }) => {
  const eventId = await api.findEventId();

  const created = await api.createBooking({ eventId, quantity: 2, ...customer });
  expect(created.status()).toBe(201);
  const { data } = await created.json();
  cleanup.push(data.id);
  expect(data).toMatchObject({ eventId, quantity: 2, status: 'confirmed' });

  expect((await api.getBooking(data.id)).status()).toBe(200);
  expect((await api.deleteBooking(data.id)).ok()).toBeTruthy();
  expect((await api.getBooking(data.id)).status()).toBe(404);
});

test('quantity 0 is rejected', async ({ api }) => {
  const eventId = await api.findEventId();
  const res = await api.createBooking({ eventId, quantity: 0, ...customer });
  expect(res.status()).toBe(400);
});
