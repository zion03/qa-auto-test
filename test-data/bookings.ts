export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds: string;
}

/** Test data from specs/api/booking.md. */
export const newBooking: Booking = {
  firstname: 'John',
  lastname: 'Doe',
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: '2027-01-10', checkout: '2027-01-15' },
  additionalneeds: 'Breakfast',
};

export const updatedBooking: Booking = {
  ...newBooking,
  firstname: 'Jane',
  totalprice: 200,
  additionalneeds: 'Late checkout',
};

export const nonExistentBookingId = 999999999;

/** newBooking without the required `firstname` and `totalprice`. */
export const invalidBooking: Omit<Booking, 'firstname' | 'totalprice'> = (({ firstname, totalprice, ...rest }) => rest)(newBooking);
