import { pubsub } from "../utils/db";
// Define RecognitionPayload here if not exported from db
type RecognitionPayload = {
  to: string;
  // add other properties as needed
};

const Subscription = {
  recognitionReceived: {
    subscribe: (_: any, { userId }: { userId: string }) => {
      // If using graphql-subscriptions PubSub, this works:
      if (typeof (pubsub as any).asyncIterator === "function") {
        return (pubsub as any).asyncIterator("RECOGNITION_RECEIVED");
      }
      // Otherwise, implement or import an asyncIterator method as needed
      throw new Error("pubsub.asyncIterator is not implemented. Please use a compatible PubSub implementation.");
    },
    resolve: (payload: RecognitionPayload, args: { userId: string }) => {
      if (payload.to === args.userId) {
        return payload;
      }
      return null;
    },
  },
};

export default Subscription;