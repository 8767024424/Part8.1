# Backend (Apollo Server)
## Install & Run
1. cd backend
2. npm install
3. npm start
The GraphQL server will be available (by default) at http://localhost:4000/
Example query:
```
query {
  genres
  allBooks(genre: "javascript") {
    title author published genres
  }
}
```
