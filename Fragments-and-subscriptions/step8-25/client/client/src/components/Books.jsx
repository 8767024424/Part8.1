const Books = ({ books }) => {
  return (
    <div>
      {books.map(b => (
        <div key={b.title}>
          {b.title} — {b.author.name}
        </div>
      ))}
    </div>
  )
}

export default Books
