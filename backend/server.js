const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Book = require("./Book");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// Add Book
app.post("/books", async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.json(book);
});

// Get All Books
app.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// Delete Book
app.delete("/books/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Book Deleted" });
});

// Update Book
app.put("/books/:id", async (req, res) => {
  await Book.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Book Updated" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});