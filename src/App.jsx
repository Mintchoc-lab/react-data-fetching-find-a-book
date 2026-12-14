import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [searchText, setSearchText] = useState("");
  const [books, setBooks] = useState([]);

  useEffect(() => {
    if (!searchText.trim()) {
      setBooks([]);
      return;
    }

    const timerId = setTimeout(() => {
      const fetchBooks = async () => {
        try {
          const response = await axios.get(
            "https://openlibrary.org/search.json",
            {
              params: {
                q: searchText,
              },
            }
          );
          setBooks(response.data.docs || []);
        } catch (error) {
          console.error("Error fetching books:", error);
        }
      };

      fetchBooks();
    }, 500);

    return () => {
      clearTimeout(timerId);
    };
  }, [searchText]);

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        placeholder="Search for a book..."
      />

      <ul>
        {books.map((book) => (
          <li key={book.key}>{book.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;