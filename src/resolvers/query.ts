import { users, recognitions } from "../utils/db";
import { requireRole } from "../utils/roles";
import { getRecentRecognitionsForUser } from "../utils/db";

export default {
  recognitions: (_: any, { toUserId }: { toUserId?: string }, { user }: any) => {
    if (!toUserId) {
        // If no specific user is requested, require higher role to access all recognitions
      requireRole(user, ["MANAGER", "HR", "ADMIN"]);
    }
    return recognitions.filter(r => !toUserId || r.to === toUserId);
  },
  getBatchedRecognitions: (_: any, { userId }: any, { user }: any) => {
  if (user.id !== userId) {
    requireRole(user, ["MANAGER", "HR", "ADMIN"]);
  }
  return getRecentRecognitionsForUser(userId);
},

  analytics: (_: any, __: any, { user }: any) => {
    requireRole(user, ["MANAGER", "HR", "ADMIN"]);

    const byTeam: Record<string, number> = {};
    const byKeyword: Record<string, number> = {};

    recognitions.forEach(r => {
      const toUser = users.find(u => u.id === r.to);
      if (toUser) {
        byTeam[toUser.team] = (byTeam[toUser.team] || 0) + 1;
      }

      r.message.split(" ").forEach((word: string) => {
        const keyword = word.toLowerCase();
        if (keyword.length > 3) {
          byKeyword[keyword] = (byKeyword[keyword] || 0) + 1;
        }
      });
    });

    return {
      totalRecognitions: recognitions.length,
      byTeam: Object.entries(byTeam).map(([team, count]) => ({ team, count })),
      byKeyword: Object.entries(byKeyword).map(([keyword, count]) => ({ keyword, count })),
    };
  },

  me: (_: any, __: any, { user }: any) => user,
};