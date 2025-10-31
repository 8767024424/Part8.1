import { ApolloServer } from 'apollo-server'
import mongoose from 'mongoose'
import 'dotenv/config'
import { typeDefs } from './typeDefs.js'
import { resolvers } from './resolvers.js'

console.log('connecting to', process.env.MONGODB_URI)

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('connected to MongoDB'))
  .catch((error) => console.log('error connection to MongoDB:', error.message))

const server = new ApolloServer({
  typeDefs,
  resolvers
})

server.listen().then(({ url }) => {
  console.log(`Server ready at ${url}`)
})
