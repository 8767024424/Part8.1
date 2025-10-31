import { gql } from '@apollo/client'

export const ALL_GENRES = gql`
  query {
    genres
  }
`

export const BOOKS_BY_GENRE = gql`
  query booksByGenre($genre: String) {
    allBooks(genre: $genre) {
      title
      author
      published
      genres
      id
    }
  }
`
