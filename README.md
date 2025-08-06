# Employee Recognition GraphQL API

This is a real-time employee recognition system built using GraphQL and TypeScript. It allows employees to send kudos with emojis and visibility options (public, private, anonymous), supports role-based access, and includes basic analytics.

---

##  Features

- Send recognitions between employees
- Support for emojis, visibility levels (public/private/anonymous)
- Real-time notifications via GraphQL subscriptions
- Basic analytics (by team, by keyword)
- Role-based access control enforced by user roles
- Extensible for future features (badges, likes, comments)
- Batch fallback query support (last 10 minutes)
- Simulated Slack/Teams notification integration

---

## Tech Stack

- Node.js + TypeScript
- Apollo Server (GraphQL)
- `graphql-subscriptions` (PubSub)
- In-memory mock DB (`users`, `recognitions`)
- UUID for ID generation

---

##  How to Run

###  Install Dependencies

```bash
npm install
```

###  Start the Server

```bash
npm run start
```

Then visit GraphQL Playground at:  
`http://localhost:4000/`

---

##  Usage Instructions

### Authorization (simulate user)

Set this header in GraphQL Playground:

```json
{
  "Authorization": "user-1"
}
```

Available users:

| ID | Name    | Role     | Team         |
|----|---------|----------|--------------|
| 1  | Raghava | Employee | Engineering  |
| 2  | Robert  | Manager  | Engineering  |
| 3  | Carol   | HR       | People Ops   |

---

###  Example Mutations

```graphql
mutation {
  sendRecognition(
    toUserId: "2",
    message: "Great sprint planning!",
    emoji: "💡",
    visibility: PUBLIC
  ) {
    id
    from { name }
    to { name }
    createdAt
  }
}
```

---

###  Query Recognitions

```graphql
query {
  recognitions {
    message
    emoji
    visibility
    from { name }
    to { name }
  }
}
```

###  Batch Fallback Recognitions

```graphql
query {
  getBatchedRecognitions(userId: "2") {
    message
    emoji
    createdAt
  }
}
```

---

###  Analytics

```graphql
query {
  analytics {
    totalRecognitions
    byTeam { team count }
    byKeyword { keyword count }
  }
}
```

---

###  Subscriptions

```graphql
subscription {
  recognitionReceived(userId: "2") {
    message
    from { name }
    emoji
  }
}
```

---

##  Design Decisions & Assumptions

- `from` and `to` fields in `Recognition` are resolved dynamically from user IDs.
- Simulated auth via token like `user-1` (mimics session-based auth).
- In-memory storage used for recognitions; can swap for DB (PostgreSQL/MongoDB).
- `PubSub` used for real-time GraphQL subscription events.
- Role-based access (Manager/HR/Admin) can be enforced with middleware or field-level guards.
- Real-time is primary; fallback batching is implemented via in-memory timestamp filtering.

---

##  Extensibility Plan

- Add `Badge`, `Reaction`, `Comment` types
- Store visibility logs for audit trails
- Slack/Teams integration stub implemented; ready for webhook-based extension
- JWT auth + external identity provider (OAuth)

---

## ✅ Submission Checklist

- [x] GraphQL API Schema with types, queries, mutations, subscription
- [x] API Implementation with real-time support
- [x] Access control scaffolding
- [x] Mock data and modular structure
- [x] Developer-ready documentation with usage examples
- [x] Batch fallback delivery support for recognitions
- [x] Slack/Teams integration stub for notification delivery

---

Built with passion by Raghava Ramaiahgari