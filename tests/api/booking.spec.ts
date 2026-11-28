import { test, expect } from '../../fixtures';
import { apiAdmin } from '../../test-data/api';
import { newBooking, updatedBooking } from '../../test-data/bookings';

// Spec: specs/api/booking.md
test.describe('Booking lifecycle', () => {
  test('AC-BOOKING-01: full lifecycle: create, update, delete, verify gone', async ({ request }) => {
    let token = '';
    let bookingId = 0;

    await test.step('1. Auth: POST /auth returns 200 and a token', async () => {
      const response = await request.post('/auth', { data: apiAdmin });
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body.token).toEqual(expect.any(String));
      expect(body.token.length).toBeGreaterThan(0);
      token = body.token;
    });

    await test.step('2. Create: POST /booking returns 200, a positive bookingid and the booking', async () => {
      const response = await request.post('/booking', { data: newBooking });
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(Number.isInteger(body.bookingid)).toBe(true);
      expect(body.bookingid).toBeGreaterThan(0);
      expect(body.booking).toEqual(newBooking);
      bookingId = body.bookingid;
    });

    await test.step('3. Read: GET /booking/{id} returns the created booking', async () => {
      const response = await request.get(`/booking/${bookingId}`);
      expect(response.status()).toBe(200);
      expect(await response.json()).toEqual(newBooking);
    });

    await test.step('4. Update: PUT /booking/{id} with token returns the updated booking', async () => {
      const response = await request.put(`/booking/${bookingId}`, {
        data: updatedBooking,
        headers: { Cookie: `token=${token}` },
      });
      expect(response.status()).toBe(200);
      expect(await response.json()).toEqual(updatedBooking);
    });

    await test.step('5. Read updated: GET /booking/{id} returns the updated booking', async () => {
      const response = await request.get(`/booking/${bookingId}`);
      expect(response.status()).toBe(200);
      expect(await response.json()).toEqual(updatedBooking);
    });

    await test.step('6. Delete: DELETE /booking/{id} with token returns 201', async () => {
      const response = await request.delete(`/booking/${bookingId}`, {
        headers: { Cookie: `token=${token}` },
      });
      expect(response.status()).toBe(201);
    });

    await test.step('7. Verify gone: GET /booking/{id} returns 404', async () => {
      const response = await request.get(`/booking/${bookingId}`);
      expect(response.status()).toBe(404);
    });
  });
});
