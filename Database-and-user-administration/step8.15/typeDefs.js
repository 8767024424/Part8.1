import { gql } from 'apollo-server'

export const typeDefs = gql`
  type Book {
    title: String!
    author: String!
    published: Int
    id: ID!
  }

  type Query {
    bookCount: Int!
    allBooks: [Book!]!
  }

  type Mutation {
    addBook(
      title: String!
      author: String!
      published: Int
    ): Book
  }
`
