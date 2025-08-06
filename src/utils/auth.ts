import { users } from "./db";

/**
 * Simulates extracting a user from a fake token.
 * Expects token format: user-<id>, e.g., "user-1"
 */
export function getUserFromToken(token: string) {
  return users.find(user => token === `user-${user.id}`) || users[0];
}