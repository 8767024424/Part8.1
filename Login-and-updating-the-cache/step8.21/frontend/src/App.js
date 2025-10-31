import React from 'react'
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client'
import BooksByGenre from './BooksByGenre'

const client = new ApolloClient({
  uri: 'http://localhost:4000/',
  cache: new InMemoryCache()
})

export default function App() {
  return (
    <ApolloProvider client={client}>
      <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
        <h1>Books by Genre (GraphQL)</h1>
        <BooksByGenre />
      </div>
    </ApolloProvider>
  )
}
