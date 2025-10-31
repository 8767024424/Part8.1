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

// Define the GraphQL schema using GraphQL's schema definition language
const typeDefs = gql`
  type Query {
    bookCount: Int!
    authorCount: Int!
  }
`;

// Define resolvers that match the schema
const resolvers = {
    Query: {
        bookCount: () => books.length,
        authorCount: () => {
            // Get unique authors from the books data
            const authors = new Set(books.map(book => book.author));
            return authors.size;
        }
    }
};

// Create an Apollo Server instance
const server = new ApolloServer({
    typeDefs,
    resolvers,
});

// Start the server and listen on port 4000
server.listen().then(({ url }) => {
    console.log(`Server ready at ${url}`);
});