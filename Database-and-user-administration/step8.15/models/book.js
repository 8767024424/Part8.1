import mongoose from 'mongoose'

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 5
  },
  author: {
    type: String,
    required: true,
    minlength: 3
  },
  published: {
    type: Number
  }
})

export default mongoose.model('Book', bookSchema)
