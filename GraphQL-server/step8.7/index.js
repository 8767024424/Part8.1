const { ApolloServer, gql } = require('apollo-server');

let authors = [
    { name: 'Robert Martin', id: "a1", born: null },
    { name: 'Martin Fowler', id: "a2", born: 1963 },
    { name: 'Reijo Mäki', id: "a3", born: null }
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
        title: 'Pimeyden tango',
        published: 1997,
        author: 'Reijo Mäki',
        id: "b2",
        genres: ['crime']
    }
];

// Define the GraphQL schema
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

  type Mutation {
    editAuthor(
      name: String!
      setBornTo: Int!
    ): Author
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
    },
    Mutation: {
        editAuthor: (root, args) => {
            const author = authors.find(a => a.name === args.name);
            if (!author) {
                return null;
            }
            const updatedAuthor = { ...author, born: args.setBornTo };
            authors = authors.map(a => a.name === args.name ? updatedAuthor : a);
            return updatedAuthor;
        }
    }
};

// Create and start the Apollo Server
const server = new ApolloServer({
    typeDefs,
    resolvers,
});

server.listen().then(({ url }) => {
    console.log(`Server ready at ${url}`);
});