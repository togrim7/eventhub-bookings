import { APIRequestContext, expect } from '@playwright/test';
import { env } from '../env';

export interface Booking {
  id: number;
  bookingRef: string;
  eventId: number;
  quantity: number;
  status: string;
}

export interface BookingInput {
  eventId: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  quantity: number;
}

export async function login(request: APIRequestContext): Promise<string> {
  const res = await request.post(`${env.apiUrl()}auth/login`, {
    data: { email: env.email(), password: env.password() },
  });
  expect(res.ok(), `Login failed: ${res.status()}`).toBeTruthy();
  const { token } = await res.json();
  expect(token, 'Response has no token').toBeTruthy();
  return token;
}

export class EventHubApi {
  constructor(private request: APIRequestContext, private token: string) {}

  private headers() {
    return { Authorization: `Bearer ${this.token}` };
  }

  /** First event with enough free seats (no hard-coded ID). */
  async findEventId(minSeats = 2): Promise<number> {
    const res = await this.request.get(`${env.apiUrl()}events`, { headers: this.headers() });
    expect(res.ok()).toBeTruthy();
    const { data } = await res.json();
    const event = data.find((e: { availableSeats: number }) => e.availableSeats >= minSeats);
    expect(event, 'No event with available seats').toBeTruthy();
    return event.id;
  }

  createBooking(input: BookingInput) {
    return this.request.post(`${env.apiUrl()}bookings`, { headers: this.headers(), data: input });
  }

  getBooking(id: number) {
    return this.request.get(`${env.apiUrl()}bookings/${id}`, { headers: this.headers() });
  }

  deleteBooking(id: number) {
    return this.request.delete(`${env.apiUrl()}bookings/${id}`, { headers: this.headers() });
  }
}
