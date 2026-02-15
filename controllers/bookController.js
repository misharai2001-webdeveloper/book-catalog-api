const Book = require("../models/Book");

// Create book
exports.createBook = async (req, res) => {
  try {
    console.log("User from token:", req.user);

    const book = await Book.create({
      title: req.body.title,
      author: req.body.author,
      publishedYear: req.body.publishedYear,
      createdBy: req.user.id,
    });

    res.status(201).json(book);
  } catch (error) {
    console.error("Create Book Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get all books
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    console.error("Get Books Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get book by ID
exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
  } catch (error) {
    console.error("Get Book Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Update book
exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    const updatedBook = await Book.findByIdAndUpdate(
  req.params.id,
  req.body,
  { returnDocument: "after" }
);


    res.json(updatedBook);
  } catch (error) {
    console.error("Update Book Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Delete book
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    await book.deleteOne();
    res.json({ message: "Book removed" });
  } catch (error) {
    console.error("Delete Book Error:", error);
    res.status(500).json({ message: error.message });
  }
};
