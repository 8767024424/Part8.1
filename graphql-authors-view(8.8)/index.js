const { ApolloServer, gql } = require('apollo-server');

let authors = [
    { name: 'Robert Martin', id: "a1", born: 1952 },
    { name: 'Martin Fowler', id: "a2", born: 1963 },
    { name: 'Fyodor Dostoevsky', id: "a3", born: 1821 },
    { name: 'Joshua Kerievsky', id: "a4", born: null },
    { name: 'Sandi Metz', id: "a5", born: null }
];

let books = [
    {
        title: 'Clean Code',
        published: 2008,
        author: 'Robert Martin',
        id: "b1",
        genres: ['programming']
    },
    {
        title: 'Agile Software Development',
        published: 2002,
        author: 'Robert Martin',
        id: "b2",
        genres: ['agile']
    },
    {
        title: 'Refactoring, 2nd Edition',
        published: 2018,
        author: 'Martin Fowler',
        id: "b3",
        genres: ['programming']
    },
    {
        title: 'The Karamazov Brothers',
        published: 1880,
        author: 'Fyodor Dostoevsky',
        id: "b4",
        genres: ['classic']
    },
    {
        title: 'Crime and punishment',
        published: 1866,
        author: 'Fyodor Dostoevsky',
        id: "b5",
        genres: ['classic']
    },
    {
        title: 'Refactoring to patterns',
        published: 2004,
        author: 'Joshua Kerievsky',
        id: "b6",
        genres: ['refactoring']
    },
    {
        title: 'Practical Object-Oriented Design in Ruby',
        published: 2012,
        author: 'Sandi Metz',
        id: "b7",
        genres: ['programming']
    }
];

// The GraphQL schema
const typeDefs = gql`
  type Author {
    name: String!
    born: Int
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

// Resolvers for the queries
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
        }
    },
    Author: {
        bookCount: (root) => {
            return books.filter(book => book.author === root.name).length;
        }
    },
    Book: {
        author: (root) => {
            return authors.find(author => author.name === root.author);
        }
    }
};

const server = new ApolloServer({
    typeDefs,
    resolvers,
});

server.listen().then(({ url }) => {
    console.log(`Server ready at ${url}`);
});