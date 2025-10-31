import Book from './models/book.js'
import Author from './models/author.js'
import User from './models/user.js'
import jwt from 'jsonwebtoken'
import { GraphQLError } from 'graphql'

const hardcodedPassword = "secret"

export const resolvers = {
  Query: {
    bookCount: () => Book.collection.countDocuments(),
    authorCount: () => Author.collection.countDocuments(),
    allBooks: async () => Book.find({}).populate('author'),
    allAuthors: async () => Author.find({}),
    me: (root, args, context) => context?.currentUser
  },

  Author: { bookCount: (root) => Book.countDocuments({ author: root._id }) },

  Mutation: {
    createUser: async (root, args) => {
      const user = new User({ ...args })
      return user.save().catch(err => {
        throw new GraphQLError(err.message, { extensions: { code:'BAD_USER_INPUT', invalidArgs: args } })
      })
    },

    login: async (root, args) => {
      const user = await User.findOne({ username: args.username })
      if (!user || args.password !== hardcodedPassword) {
        throw new GraphQLError("wrong credentials", { extensions:{ code:'BAD_USER_INPUT' }})
      }
      const token = jwt.sign({ id:user._id, username:user.username }, process.env.JWT_SECRET)
      return { value: token }
    },

    addBook: async (root, args, context) => {
      if (!context?.currentUser) throw new GraphQLError("Not authenticated")
      let author = await Author.findOne({ name: args.author })
      if (!author) author = await new Author({ name: args.author }).save()
      const book = new Book({ ...args, author: author._id })
      return book.save().then(b => b.populate('author')).catch(err => {
        throw new GraphQLError(err.message, { extensions: { code:'BAD_USER_INPUT' }})
      })
    },

    editAuthor: async (root, args, context) => {
      if (!context?.currentUser) throw new GraphQLError("Not authenticated")
      const author = await Author.findOne({ name: args.name })
      if (!author) return null
      author.born = args.setBornTo
      return author.save()
    }
  }
}
