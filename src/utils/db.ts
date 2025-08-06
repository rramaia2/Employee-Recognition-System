import { PubSub } from "graphql-subscriptions";


type EventsMap = {
  RECOGNITION_RECEIVED: { to: string; message: string };
};

export const pubsub = new PubSub<EventsMap>();

export const users = [
  {
    id: "1",
    name: "Raghava",
    email: "ramaiah.raghava@gmail.com",
    role: "EMPLOYEE",
    team: "Software Development",
  },
  {
    id: "2",
    name: "Robert",
    email: "robert.fox@gmail.com",
    role: "MANAGER",
    team: "Engineering",
  },
  {
    id: "3",
    name: "Tina",
    email: "tina.johanasson@gmail.com",
    role: "HR",
    team: "People",
  }
];

export const recognitions: any[] = [];

export const delayedRecognitions: any[] = [];

// Function to get recent recognitions for a user
export function getRecentRecognitionsForUser(userId: string) {
  const tenMinutesAgo = Date.now() - 10 * 60 * 1000;
  return delayedRecognitions.filter(
    r => r.to === userId && new Date(r.createdAt).getTime() >= tenMinutesAgo
  );
}