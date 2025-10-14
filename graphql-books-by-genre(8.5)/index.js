const { ApolloServer, gql } = require('apollo-server');

let authors = [
    { name: 'Robert Martin', id: "a1" },
    { name: 'Martin Fowler', id: "a2" },
    { name: 'Fyodor Dostoevsky', id: "a3" },
    { name: 'Joshua Kerievsky', id: "a4" },
    { name: 'Sandi Metz', id: "a5" }
];

let books = [
    {
        title: 'Clean Code',
        published: 2008,
        author: 'Robert Martin',
        id: "b1",
        genres: ['programming', 'refactoring']
    },
    {
        title: 'Agile Software Development',
        published: 2002,
        author: 'Robert Martin',
        id: "b2",
        genres: ['agile', 'refactoring']
    },
    {
        title: 'Refactoring, 2nd Edition',
        published: 2018,
        author: 'Martin Fowler',
        id: "b3",
        genres: ['programming', 'refactoring']
    },
    {
        title: 'Crime and punishment',
        published: 1866,
        author: 'Fyodor Dostoevsky',
        id: "b4",
        genres: ['classic', 'crime']
    },
    {
        title: 'The Karamazov Brothers',
        published: 1880,
        author: 'Fyodor Dostoevsky',
        id: "b5",
        genres: ['classic', 'literature']
    },
    {
        title: 'Effective Java',
        published: 2018,
        author: 'Joshua Kerievsky',
        id: "b6",
        genres: ['programming']
    },
    {
        title: 'Practical Object-Oriented Design in Ruby',
        published: 2012,
        author: 'Sandi Metz',
        id: "b7",
        genres: ['programming', 'ruby', 'refactoring']
    }
];

// Define the GraphQL schema
const typeDefs = gql`
  type Author {
    name: String!
    bookCount: Int!
    id: ID!
  }

  type Book {
    title: String!
    published: Int!
    author: Author!
    genres: [String!]!
    id: ID!
  }

  type Query {
    allAuthors: [Author!]!
    allBooks(author: String, genre: String): [Book!]!
  }
`;

// Define the resolvers
const resolvers = {
    Query: {
        allAuthors: () => authors,
        allBooks: (root, args) => {
            let filteredBooks = books;

            if (args.author) {
                filteredBooks = filteredBooks.filter(book => book.author === args.author);
            }
            
            if (args.genre) {
                filteredBooks = filteredBooks.filter(book => book.genres.includes(args.genre));
            }

            return filteredBooks;
        },
    },
    Author: {
        bookCount: (root) => {
            return books.filter(book => book.author === root.name).length;
        }
    },
};

// Create and start the Apollo Server
const server = new ApolloServer({
    typeDefs,
    resolvers,
});

server.listen().then(({ url }) => {
    console.log(`Server ready at ${url}`);
});