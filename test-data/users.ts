/** SauceDemo public demo accounts (published on the login page). */
const password = process.env.SAUCE_PASSWORD ?? 'secret_sauce';

export const users = {
  standard: {
    username: process.env.SAUCE_USERNAME ?? 'standard_user',
    password,
  },
  lockedOut: {
    username: 'locked_out_user',
    password,
  },
} as const;

export const invalidPassword = 'wrong_password';
