import Book from './models/book.js'
import { GraphQLError } from 'graphql'

export const resolvers = {
  Query: {
    bookCount: async () => Book.collection.countDocuments(),
    allBooks: async () => Book.find({})
  },
  Mutation: {
    addBook: async (root, args) => {
      const book = new Book({ ...args })
      try {
        return await book.save()
      } catch (error) {
        throw new GraphQLError(error.message, {
          extensions: {
            code: 'BAD_USER_INPUT',
            invalidArgs: args,
            error
          }
        })
      }
    }
  }
}
