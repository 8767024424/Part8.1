const { ApolloServer, gql } = require('apollo-server');
const { v4: uuidv4 } = require('uuid');

let authors = [
    { name: 'Robert Martin', id: "a1", born: null },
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
        genres: ['programming', 'refactoring']
    },
    {
        title: 'Agile Software Development',
        published: 2002,
        author: 'Robert Martin',
        id: "b2",
        genres: ['agile', 'refactoring']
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
    addBook(
      title: String!
      author: String!
      published: Int!
      genres: [String!]!
    ): Book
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
        addBook: (root, args) => {
            let author = authors.find(a => a.name === args.author);
            
            // If the author does not exist, add a new one
            if (!author) {
                const newAuthor = { name: args.author, id: uuidv4(), born: null };
                authors = authors.concat(newAuthor);
                author = newAuthor;
            }

            // Create the new book object
            const newBook = { ...args, id: uuidv4(), author: args.author };
            books = books.concat(newBook);
            
            return newBook;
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