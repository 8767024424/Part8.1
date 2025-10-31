import mongoose from 'mongoose'
const bookSchema = new mongoose.Schema({
  title: String,
  published: Number,
  author: String,
  genres: [String]
})
export default mongoose.model('Book', bookSchema)