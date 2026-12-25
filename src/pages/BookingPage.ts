import { Page } from '@playwright/test';

export class BookingPage {
  constructor(private page: Page) {}

  /** Fills in the form and returns the created booking from the API response. */
  async book(eventId: number, c: { customerName: string; customerEmail: string; customerPhone: string }) {
    await this.page.goto(`/events/${eventId}`);
    await this.page.getByRole('textbox', { name: 'Full Name' }).fill(c.customerName);
    await this.page.getByRole('textbox', { name: 'Email' }).fill(c.customerEmail);
    await this.page.getByRole('textbox', { name: 'Phone Number' }).fill(c.customerPhone);

    const response = this.page.waitForResponse(
      (r) => r.url().endsWith('/api/bookings') && r.request().method() === 'POST',
    );
    await this.page.getByRole('button', { name: 'Confirm Booking' }).click();
    const { data } = await (await response).json();
    return data as { id: number; bookingRef: string };
  }

  async cancel(id: number) {
    await this.page.goto(`/bookings/${id}`);
    await this.page.getByRole('button', { name: 'Cancel Booking' }).click();
    await this.page.getByTestId('confirm-dialog-yes').click();
  }
}