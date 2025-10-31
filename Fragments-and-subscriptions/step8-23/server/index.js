import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { makeExecutableSchema } from '@graphql-tools/schema';
import express from 'express';
import http from 'http';
import cors from 'cors';
import bodyParser from 'body-parser';

// ✅ Correct imports for Node 22 + latest graphql-ws
import { WebSocketServer } from 'ws';
import { useServer } from 'graphql-ws/lib/use/ws';

const books = [
  { title: "Book A", author: "Author A", id: "1" },
];

const typeDefs = `#graphql
  type Book {
    title: String!
    author: String!
    id: ID!
  }

  type Query {
    books: [Book!]!
  }

  type Subscription {
    bookAdded: Book!
  }

  type Mutation {
    addBook(title: String!, author: String!): Book!
  }
`;

const subscribers = [];
const onBookAdded = fn => subscribers.push(fn);

const resolvers = {
  Query: {
    books: () => books,
  },
  Mutation: {
    addBook: (_, { title, author }) => {
      const book = { title, author, id: String(Date.now()) };
      books.push(book);
      subscribers.forEach(fn => fn(book));
      return book;
    }
  },
  Subscription: {
    bookAdded: {
      subscribe: () => ({
        next: () => new Promise(resolve => onBookAdded(book => resolve({ data: { bookAdded: book }}))),
        return: () => ({}),
        throw: () => ({})
      })
    }
  }
};

const schema = makeExecutableSchema({ typeDefs, resolvers });

const app = express();
app.use(cors());
app.use(bodyParser.json());

const httpServer = http.createServer(app);

const server = new ApolloServer({ schema });
await server.start();
app.use('/graphql', expressMiddleware(server));

// ✅ WebSocket for subscriptions
const wsServer = new WebSocketServer({ server: httpServer, path: '/graphql' });
useServer({ schema }, wsServer);

const PORT = 4000;
httpServer.listen(PORT, () =>
  console.log(`✅ Server running at http://localhost:${PORT}/graphql`)
);
