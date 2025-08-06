import Query from "./query";
import Mutation from "./mutation";
import Subscription from "./subscription";
import { users } from "../utils/db";

export default {
  Query,
  Mutation,
  Subscription,

  Recognition: {
    from: (parent: any) => users.find(u => u.id === parent.from),
    to: (parent: any) => users.find(u => u.id === parent.to),
  },
};