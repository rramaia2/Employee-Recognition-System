import { GraphQLError } from "graphql";

export function requireRole(user: any, allowedRoles: string[]) {
  if (!allowedRoles.includes(user.role)) {
    throw new GraphQLError(`Access denied. Requires role: ${allowedRoles.join(", ")}`);
  }
}