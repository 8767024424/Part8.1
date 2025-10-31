// Sample data for books & authors (in-memory)
const books = [
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', published: 1925, genres: ['classic','novel'], id: '1' },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', published: 1960, genres: ['classic','novel'], id: '2' },
  { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', published: 2018, genres: ['programming','javascript'], id: '3' },
  { title: 'You Don\'t Know JS', author: 'Kyle Simpson', published: 2015, genres: ['programming','javascript'], id: '4' },
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', published: 1937, genres: ['fantasy','classic'], id: '5' }
]

const authors = [
  { name: 'F. Scott Fitzgerald' },
  { name: 'Harper Lee' },
  { name: 'Marijn Haverbeke' },
  { name: 'Kyle Simpson' },
  { name: 'J.R.R. Tolkien' }
]

module.exports = { books, authors }
