// src/App.js
import React, { useState } from 'react';
import books from './Books';
import './App.css';

function App() {
  const [selectedGenre, setSelectedGenre] = useState('All');

  const genres = ['All', ...new Set(books.map(book => book.genre))];

  const handleGenreChange = (event) => {
    setSelectedGenre(event.target.value);
  };

  const filteredBooks = selectedGenre === 'All'
    ? books
    : books.filter(book => book.genre === selectedGenre);

  return (
    <div className="App">
      <h1>Book List</h1>
      <div className="filter-container">
        <label htmlFor="genre-select">Filter by Genre: </label>
        <select id="genre-select" onChange={handleGenreChange} value={selectedGenre}>
          {genres.map(genre => (
            <option key={genre} value={genre}>{genre}</option>
          ))}
        </select>
      </div>
      <div className="book-list">
        {filteredBooks.length > 0 ? (
          <ul>
            {filteredBooks.map(book => (
              <li key={book.id}>
                <strong>{book.title}</strong> by {book.author} ({book.genre})
              </li>
            ))}
          </ul>
        ) : (
          <p>No books found for this genre.</p>
        )}
      </div>
    </div>
  );
}

export default App;