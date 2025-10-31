import express from 'express'
import http from 'http'
import { ApolloServer } from 'apollo-server-express'
import mongoose from 'mongoose'
import { WebSocketServer } from 'ws'
import { useServer } from 'graphql-ws/lib/use/ws'
import Book from './models/Book.js'
import { makeExecutableSchema } from '@graphql-tools/schema'

mongoose.connect('mongodb://127.0.0.1:27017/books')

const typeDefs = `
  type Book {
    title: String!
    published: Int!
    author: String!
    genres: [String!]!
  }

  type Query {
    bookCount: Int!
    allBooks(genre: String): [Book!]!
  }

  type Mutation {
    addBook(
      title: String!
      published: Int!
      author: String!
      genres: [String!]!
    ): Book
  }

  type Subscription {
    bookAdded: Book!
  }
`

import { PubSub } from 'graphql-subscriptions'
const pubsub = new PubSub()

const resolvers = {
  Query: {
    bookCount: () => Book.collection.countDocuments(),
    allBooks: async (_, args) => {
      if (!args.genre) return Book.find({})
      return Book.find({ genres: args.genre })
    }
  },
  Mutation: {
    addBook: async (_, args) => {
      const book = new Book({ ...args })
      await book.save()
      pubsub.publish("BOOK_ADDED", { bookAdded: book })
      return book
    }
  },
  Subscription: {
    bookAdded: {
      subscribe: () => pubsub.asyncIterator("BOOK_ADDED")
    }
  }
}

const app = express()
const httpServer = http.createServer(app)

const schema = makeExecutableSchema({ typeDefs, resolvers })

const wsServer = new WebSocketServer({ server: httpServer, path: '/graphql' })
useServer({ schema }, wsServer)

const server = new ApolloServer({ schema })
await server.start()
server.applyMiddleware({ app })

httpServer.listen(4000, () => {
  console.log('Server running http://localhost:4000/graphql')
})
