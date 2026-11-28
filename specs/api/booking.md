# Booking lifecycle

- **Area:** API
- **Target:** https://restful-booker.herokuapp.com
- **Feature code:** `BOOKING`
- **Test file:** `tests/api/booking.spec.ts`

## Description

CRUD for hotel bookings.

| Operation | Request | Auth | Documented success |
|-----------|---------|------|--------------------|
| Create | `POST /booking` (JSON body) | none | `200`, `{ "bookingid": <int>, "booking": { ...payload } }` |
| Read | `GET /booking/{id}` | none | `200`, booking object |
| Update | `PUT /booking/{id}` (full JSON body) | `Cookie: token=<token>` | `200`, updated booking object |
| Delete | `DELETE /booking/{id}` | `Cookie: token=<token>` | `201`, body `Created` |
| Read deleted | `GET /booking/{id}` | none | `404`, body `Not Found` |

Booking object:

```json
{
  "firstname": "string",
  "lastname": "string",
  "totalprice": 0,
  "depositpaid": true,
  "bookingdates": { "checkin": "YYYY-MM-DD", "checkout": "YYYY-MM-DD" },
  "additionalneeds": "string"
}
```

All requests send `Accept: application/json` (set in the `api` project); requests with a body also send `Content-Type: application/json`.

## Preconditions

- A token is obtained via `POST /auth` (see `specs/api/auth.md`) where needed. Get it in a fixture, not in a dependent test.
- Each test creates its own booking; tests do not share booking IDs.

## Test data

`test-data/bookings.ts` (to be added):

- **newBooking:** `firstname` `John`, `lastname` `Doe`, `totalprice` `150`, `depositpaid` `true`, `bookingdates` `2027-01-10` → `2027-01-15`, `additionalneeds` `Breakfast`
- **updatedBooking:** same as newBooking but `firstname` `Jane`, `totalprice` `200`, `additionalneeds` `Late checkout`
- **invalidBooking:** newBooking without `firstname` and `totalprice`
- **nonExistentId:** `999999999`

## Acceptance criteria

### AC-BOOKING-01: Full lifecycle: create, update, delete, verify gone

One test with `test.step` per step:

1. **Auth:** `POST /auth` with admin credentials returns `200` and a token.
2. **Create:** `POST /booking` with newBooking returns `200`; `bookingid` is a positive integer; `booking` deep-equals newBooking.
3. **Read:** `GET /booking/{bookingid}` returns `200`; the body deep-equals newBooking.
4. **Update:** `PUT /booking/{bookingid}` with updatedBooking and the token cookie returns `200`; the body deep-equals updatedBooking.
5. **Read updated:** `GET /booking/{bookingid}` returns `200`; the body deep-equals updatedBooking.
6. **Delete:** `DELETE /booking/{bookingid}` with the token cookie returns `201` (documented API behaviour).
7. **Verify gone:** `GET /booking/{bookingid}` returns `404`.

### AC-BOOKING-02: Update without a token is forbidden (negative)

- **Given** a booking created with newBooking
- **When** the client sends `PUT /booking/{id}` with updatedBooking and **no** token cookie
- **Then** the status is `403`
- **And** a following `GET /booking/{id}` still returns newBooking unchanged

### AC-BOOKING-03: Create with missing required fields is rejected (negative)

- **Given** invalidBooking (no `firstname`, no `totalprice`)
- **When** the client sends `POST /booking`
- **Then** the status is `400` (client error for an invalid payload)
- **And** the response has no `bookingid`

### AC-BOOKING-04: Reading a non-existent booking returns 404 (negative / boundary)

- **When** the client sends `GET /booking/999999999`
- **Then** the status is `404`

## Notes

- **Quirk, not a bug:** `DELETE` returns `201 Created`. This is what the API documentation states, so AC-BOOKING-01 asserts `201`.
- **AC-BOOKING-03:** confirmed in CI: the API answers an invalid payload with `500 Internal Server Error`. Filed as BUG-001; the `400` assertion is kept and the test is marked `test.fail()`.

## Out of scope

- `PATCH` (partial update), `GET /booking` list filters, `Authorization: Basic`.
- Date validation (checkout before checkin) and type validation; possible follow-up edge cases.

## Known bugs

| AC | Bug | Status |
|----|-----|--------|
| AC-BOOKING-03 | BUG-001: `POST /booking` with missing required fields returns `500` instead of `400` | Open; test marked `test.fail()` |
