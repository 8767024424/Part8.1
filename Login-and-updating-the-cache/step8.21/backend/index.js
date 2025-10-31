const { ApolloServer, gql } = require('apollo-server')
const { books, authors } = require('./data')

const typeDefs = gql`
  type Book {
    title: String!
    author: String!
    published: Int!
    genres: [String!]!
    id: ID!
  }

  type Query {
    allBooks(genre: String): [Book!]!
    genres: [String!]!
  }
`

const resolvers = {
  Query: {
    allBooks: (root, args) => {
      if (!args.genre) return books
      return books.filter(b => b.genres.includes(args.genre))
    },
    genres: () => {
      const s = new Set()
      books.forEach(b => b.genres.forEach(g => s.add(g)))
      return Array.from(s)
    }
  }
}

const server = new ApolloServer({
  typeDefs,
  resolvers
})

server.listen().then(({ url }) => {
  console.log(`🚀  Server ready at ${url}`)
})
