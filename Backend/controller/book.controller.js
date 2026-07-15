import Book from "../model/book.model.js";

// 📖 Sab books fetch karne wala controller
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find(); // 🔍 DB se sab books lao
    res.json(books);
  } catch (error) {
    console.error("Error fetching books:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
