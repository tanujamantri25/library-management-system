import { useEffect, useState } from "react";
import axios from "axios";

function BookList() {
  const [books, setBooks] = useState([]);

  const getBooks = async () => {
    const res = await axios.get("http://localhost:5000/books");
    setBooks(res.data);
  };

  const deleteBook = async (id) => {
    await axios.delete(`http://localhost:5000/books/${id}`);
    getBooks();
  };

  useEffect(() => {
    getBooks();
  }, []);

  return (
    <div>
      <h2>Book List</h2>

      {books.map((book) => (
        <div key={book._id}>
          <p>
            <b>{book.title}</b> - {book.author} ({book.category})
          </p>

          <button onClick={() => deleteBook(book._id)}>
            Delete
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default BookList;