const { ApolloServer, gql } = require('apollo-server');
const { v4: uuidv4 } = require('uuid');

let authors = [
  { name: 'Robert Martin', id: "a1", born: 1952 },
  { name: 'Martin Fowler', id: "a2", born: 1963 }
];

let books = [
  {
    title: 'Clean Code',
    published: 2008,
    author: 'Robert Martin',
    id: "b1",
    genres: ['programming']
  }
];

const typeDefs = gql`
  type Author {
    name: String!
    born: Int
    bookCount: Int!
    id: ID!
  }

  type Book {
    title: String!
    author: Author!
    published: Int!
    genres: [String!]!
    id: ID!
  }

  type Query {
    allAuthors: [Author!]!
    allBooks: [Book!]!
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

const resolvers = {
  Query: {
    allAuthors: () => authors,
    allBooks: () => books,
  },
  Author: {
    bookCount: (root) => books.filter(book => book.author === root.name).length
  },
  Book: {
    author: (root) => authors.find(author => author.name === root.author)
  },
  Mutation: {
    addBook: (root, args) => {
      let author = authors.find(a => a.name === args.author);
      if (!author) {
        const newAuthor = { name: args.author, id: uuidv4(), born: null };
        authors = authors.concat(newAuthor);
      }
      const newBook = { ...args, id: uuidv4() };
      books = books.concat(newBook);
      return newBook;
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