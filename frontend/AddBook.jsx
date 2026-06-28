import { useState } from "react";
import axios from "axios";

function AddBook() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");

  const addBook = async () => {
    await axios.post("http://localhost:5000/books", {
      title,
      author,
      category,
    });

    alert("Book Added!");

    setTitle("");
    setAuthor("");
    setCategory("");
  };

  return (
    <div>
      <h2>Add Book</h2>

      <input
        type="text"
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <br /><br />

      <button onClick={addBook}>Add Book</button>
    </div>
  );
}

export default AddBook;