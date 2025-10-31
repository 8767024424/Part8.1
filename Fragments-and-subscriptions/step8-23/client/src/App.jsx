import React, { useState } from "react";
import { ApolloClient, InMemoryCache, ApolloProvider, HttpLink, split, gql, useQuery, useMutation, useSubscription } from "@apollo/client";
import { GraphQLWsLink } from "graphql-ws";
import { createClient } from "graphql-ws";
import { getMainDefinition } from "@apollo/client/utilities";

const httpLink = new HttpLink({ uri: "http://localhost:4000/graphql" });
const wsLink = new GraphQLWsLink(createClient({ url: "ws://localhost:4000/graphql" }));

const splitLink = split(
  ({ query }) => {
    const def = getMainDefinition(query);
    return def.kind === "OperationDefinition" && def.operation === "subscription";
  },
  wsLink,
  httpLink
);

const client = new ApolloClient({
  link: splitLink,
  cache: new InMemoryCache(),
});

const ALL_BOOKS = gql`query { books { id title author } }`;
const ADD_BOOK = gql`mutation ($title:String!,$author:String!){
 addBook(title:$title,author:$author){ id title author }
}`;
const BOOK_ADDED = gql`subscription { bookAdded { id title author } }`;

function Books() {
  const { data } = useQuery(ALL_BOOKS);
  useSubscription(BOOK_ADDED, {
    onData: ({ client, data }) => {
      const newBook = data.data.bookAdded;
      client.cache.updateQuery({ query: ALL_BOOKS }, ({ books }) => ({ books: [...books, newBook] }));
    }
  });

  const [addBook] = useMutation(ADD_BOOK);
  const [title,setTitle] = useState("");
  const [author,setAuthor] = useState("");

  return (
    <div>
      <h2>Books</h2>
      {data?.books?.map(b=> <div key={b.id}>{b.title} - {b.author}</div>)}

      <h3>Add Book</h3>
      <input placeholder="title" value={title} onChange={e=>setTitle(e.target.value)}/>
      <input placeholder="author" value={author} onChange={e=>setAuthor(e.target.value)}/>
      <button onClick={()=>addBook({variables:{title,author}})}>Add</button>
    </div>
  );
}

export default function App(){
  return <ApolloProvider client={client}><Books/></ApolloProvider>
}
