import React, { useState } from 'react'
import { useQuery } from '@apollo/client'
import { ALL_GENRES, BOOKS_BY_GENRE } from './queries'

export default function BooksByGenre() {
  const [selected, setSelected] = useState(null)
  const { data: gdata, loading: gLoading } = useQuery(ALL_GENRES)
  const { data: bdata, loading: bLoading, refetch } = useQuery(BOOKS_BY_GENRE, { variables: { genre: selected } })

  if (gLoading || bLoading) return <div>Loading...</div>

  const genres = gdata?.genres || []

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <strong>Filter by genre:</strong>{' '}
        <button onClick={() => { setSelected(null); refetch({ genre: null }) }}>all</button>
        {genres.map(g => (
          <button key={g} style={{ marginLeft: 6 }} onClick={() => { setSelected(g); refetch({ genre: g }) }}>
            {g}
          </button>
        ))}
      </div>

      <h3>Selected genre: {selected || 'all'}</h3>

      <ul>
        {bdata?.allBooks?.map(book => (
          <li key={book.id}>
            <strong>{book.title}</strong> — {book.author} ({book.published}) <br />
            genres: {book.genres.join(', ')}
          </li>
        ))}
      </ul>
    </div>
  )
}
