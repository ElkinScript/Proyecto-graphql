const { gql } = require('apollo-server-express');

module.exports = gql`
  type User {
    id: Int!
    name: String!
    email: String!
    age: Int
    createdAt: String!
  }

  type Query {
    users: [User!]!
    user(id: Int!): User
  }

  type Mutation {
    createUser(name: String!, email: String!, age: Int): User!
    updateUser(id: Int!, name: String, email: String, age: Int): User!
    deleteUser(id: Int!): User!
  }
`;
