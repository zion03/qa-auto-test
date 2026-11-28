/** Restful Booker admin credentials (public demo values, published in the API docs). */
export const apiAdmin = {
  username: process.env.BOOKER_USERNAME ?? 'admin',
  password: process.env.BOOKER_PASSWORD ?? 'password123',
} as const;
