import mongoose from "mongoose";

// 📚 Book schema define kar rahe hai
const bookSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  image: String,
  title: String,
});

const Book = mongoose.model("Book", bookSchema);
export default Book;
