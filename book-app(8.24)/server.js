const express = require('express');
const path = require('path');
const WebSocket = require('ws');
const http = require('http');

const app = express();
const port = 3000;

// In-memory data store to simulate a database
let authors = [
    { name: "Robert Martin", born: 1952, bookCount: 3 },
    { name: "Martin Fowler", born: 1963, bookCount: 1 },
    { name: "Joshua Kerievsky", born: null, bookCount: 1 },
    { name: "Sandi Metz", born: 1963, bookCount: 1 }
];

let books = [
    { title: "Clean Code", author: "Robert Martin", published: 2008, genres: ["agile", "programming"] },
    { title: "Agile Software Development", author: "Robert Martin", published: 2002, genres: ["agile", "programming"] },
    { title: "Refactoring, edition 2", author: "Martin Fowler", published: 2018, genres: ["programming", "design"] },
    { title: "Refactoring to patterns", author: "Joshua Kerievsky", published: 2005, genres: ["design", "programming"] },
    { title: "Practical Object-Oriented Design", author: "Sandi Metz", published: 2012, genres: ["design", "programming"] }
];

// Middleware
app.use(express.json()); // for parsing application/json
app.use(express.static(path.join(__dirname, 'public')));

// Simple mock user with a favorite genre
const user = { username: 'user', password: 'secret', favoriteGenre: 'design' };
let loggedInUser = null;

// Create HTTP server
const server = http.createServer(app);

// Create WebSocket server
const wss = new WebSocket.Server({ server });

wss.on('connection', ws => {
    console.log('Client connected via WebSocket');
});

// Helper function to send updates to all connected WebSocket clients
const notifySubscribers = (event, payload) => {
    wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify({ event, payload }));
        }
    });
};

// API Endpoints
app.get('/api/authors', (req, res) => {
    res.json(authors);
});

app.get('/api/books', (req, res) => {
    res.json(books);
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (username === user.username && password === user.password) {
        loggedInUser = { username: user.username, favoriteGenre: user.favoriteGenre };
        res.status(200).json({ token: 'fake-jwt-token', message: 'Login successful' });
    } else {
        loggedInUser = null;
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

app.get('/api/recommendations', (req, res) => {
    if (!loggedInUser) {
        return res.status(401).json({ message: 'You must be logged in to get recommendations.' });
    }
    const favoriteGenre = loggedInUser.favoriteGenre;
    const recommendedBooks = books.filter(book => book.genres.includes(favoriteGenre));
    res.status(200).json({ genre: favoriteGenre, books: recommendedBooks });
});

app.post('/api/add-book', (req, res) => {
    if (!loggedInUser) {
        return res.status(401).json({ message: 'You must be logged in to add a book.' });
    }
    const { title, author, published, genres } = req.body;
    const newBook = { title, author, published: parseInt(published, 10), genres: genres.split(',').map(g => g.trim()) };
    books.push(newBook);

    const existingAuthor = authors.find(a => a.name === newBook.author);
    if (existingAuthor) {
        existingAuthor.bookCount = (existingAuthor.bookCount || 0) + 1;
    } else {
        authors.push({ name: newBook.author, born: null, bookCount: 1 });
    }

    // Notify all subscribers about the new book
    notifySubscribers('bookAdded', newBook);

    res.status(201).json(newBook);
});

app.post('/api/update-birthyear', (req, res) => {
    if (!loggedInUser) {
        return res.status(401).json({ message: 'You must be logged in to update an author.' });
    }
    const { authorName, born } = req.body;
    const author = authors.find(a => a.name === authorName);
    if (author) {
        author.born = parseInt(born, 10);
        res.status(200).json(author);
    } else {
        res.status(404).json({ message: 'Author not found' });
    }
});

// Serve the HTML file from the 'public' directory
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

server.listen(port, () => {
    console.log(`HTTP server running at http://localhost:${port}`);
    console.log(`WebSocket server running on port ${port}`);
});
