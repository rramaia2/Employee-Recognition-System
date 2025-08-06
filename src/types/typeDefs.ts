import gql from "graphql-tag";



const typeDefs = gql`
  enum Role {
    EMPLOYEE
    MANAGER
    HR
    ADMIN
  }

  enum Visibility {
    PUBLIC
    PRIVATE
    ANONYMOUS
  }

  type User {
    id: ID!
    name: String!
    email: String!
    role: Role!
    team: String
  }

  type Recognition {
    id: ID!
    from: User
    to: User!
    message: String!
    emoji: String
    visibility: Visibility!
    createdAt: String!
  }

  type Analytics {
    totalRecognitions: Int!
    byTeam: [TeamAnalytics!]!
    byKeyword: [KeywordAnalytics!]!
  }

  type TeamAnalytics {
    team: String!
    count: Int!
  }

  type KeywordAnalytics {
    keyword: String!
    count: Int!
  }

  type Query {
    recognitions(toUserId: ID): [Recognition!]!
    analytics: Analytics!
    getBatchedRecognitions(userId: ID!): [Recognition!]!
    me: User!
  }

  type Mutation {
    sendRecognition(
      toUserId: ID!
      message: String!
      emoji: String
      visibility: Visibility!
    ): Recognition!
  }

  type Subscription {
    recognitionReceived(userId: ID!): Recognition
  }
`;

export default typeDefs;
