import { v4 as uuid } from "uuid";
import { recognitions, pubsub, delayedRecognitions } from "../utils/db";
import { sendToSlack } from "../utils/integrations";

const Mutation = {
  sendRecognition: (
    _: any,
    { toUserId, message, emoji, visibility }: any,
    { user }: any
  ) => {
    const newRecognition = {
      id: uuid(),
      from: user.id,
      to: toUserId,
      message,
      emoji,
      visibility,
      createdAt: new Date().toISOString(),
    };

    recognitions.push(newRecognition);
    delayedRecognitions.push(newRecognition); 
    pubsub.publish("RECOGNITION_RECEIVED", newRecognition);

    sendToSlack(newRecognition); 

    return newRecognition;
  },
};

export default Mutation;