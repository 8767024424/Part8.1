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
        title: 'Refactoring, 2nd Edition',
        published: 2018,
        author: 'Martin Fowler',
        id: "b2",
        genres: ['programming']
    },
    {
        title: 'Crime and punishment',
        published: 1866,
        author: 'Fyodor Dostoevsky',
        id: "b3",
        genres: ['classic']
    },
    {
        title: 'Refactoring to patterns',
        published: 2004,
        author: 'Joshua Kerievsky',
        id: "b4",
        genres: ['refactoring']
    },
    {
        title: 'Practical Object-Oriented Design in Ruby',
        published: 2012,
        author: 'Sandi Metz',
        id: "b5",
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

  type Query {
    allAuthors: [Author!]!
  }

  type Mutation {
    editAuthor(
      name: String!
      setBornTo: Int!
    ): Author
  }
`;

const resolvers = {
    Query: {
        allAuthors: () => authors,
    },
    Author: {
        bookCount: (root) => books.filter(book => book.author === root.name).length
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

const server = new ApolloServer({
    typeDefs,
    resolvers,
});

server.listen().then(({ url }) => {
    console.log(`Server ready at ${url}`);
});