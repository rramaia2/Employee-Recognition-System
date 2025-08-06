import { users } from "./db";

export function sendToSlack(recognition: any) {
  const fromUser = users.find(u => u.id === recognition.from);
  const toUser = users.find(u => u.id === recognition.to);

  const message = `
  📢 *New Recognition*
  From: ${recognition.visibility === "ANONYMOUS" ? "Anonymous" : fromUser?.name}
  To: ${toUser?.name}
  Message: "${recognition.message}" ${recognition.emoji || ""}
  Visibility: ${recognition.visibility}
  Time: ${recognition.createdAt}
  `;

  console.log("[Slack Notification Stub]", message.trim());
}