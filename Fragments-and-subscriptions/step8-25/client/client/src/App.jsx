import { useQuery, useSubscription } from '@apollo/client'
import { ALL_BOOKS, BOOK_ADDED } from './queries'
import Books from './components/Books'

const App = () => {
  const bookResult = useQuery(ALL_BOOKS)

  useSubscription(BOOK_ADDED, {
    onData: ({ data, client }) => {
      const addedBook = data.data.bookAdded
      const dataInStore = client.readQuery({ query: ALL_BOOKS })

      if (!dataInStore.allBooks.find(b => b.title === addedBook.title)) {
        client.writeQuery({
          query: ALL_BOOKS,
          data: { allBooks: dataInStore.allBooks.concat(addedBook) },
        })
      }

      alert(`New book added: ${addedBook.title}`)
    }
  })

  if (bookResult.loading) return <div>Loading...</div>
  
  return (
    <div>
      <h2>Books</h2>
      <Books books={bookResult.data.allBooks}/>
    </div>
  )
}

export default App
