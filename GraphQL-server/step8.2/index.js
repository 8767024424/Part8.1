const { ApolloServer, gql } = require('apollo-server');

// Mock data to simulate a database
let books = [
    {
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        published: 1925,
        genres: ['classic', 'fiction'],
    },
    {
        title: 'The Lord of the Rings',
        author: 'J.R.R. Tolkien',
        published: 1954,
        genres: ['fantasy'],
    },
    {
        title: '1984',
        author: 'George Orwell',
        published: 1949,
        genres: ['dystopian', 'sci-fi'],
    },
    {
        title: 'Pride and Prejudice',
        author: 'Jane Austen',
        published: 1813,
        genres: ['classic', 'romance'],
    },
    {
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        published: 1960,
        genres: ['classic', 'fiction'],
    },
    {
        title: 'The Hobbit',
        author: 'J.R.R. Tolkien',
        published: 1937,
        genres: ['fantasy'],
    },
    {
        title: 'The Catcher in the Rye',
        author: 'J.D. Salinger',
        published: 1951,
        genres: ['fiction'],
    },
];

// Define the GraphQL schema
const typeDefs = gql`
  type Book {
    title: String!
    author: String!
    published: Int!
    genres: [String!]!
  }

  type Query {
    allBooks: [Book!]!
  }
`;

// Define the resolvers
const resolvers = {
    Query: {
        allBooks: () => books,
    },
};

// Create an Apollo Server instance
const server = new ApolloServer({
    typeDefs,
    resolvers,
});

// Start the server
server.listen().then(({ url }) => {
    console.log(`Server ready at ${url}`);
});