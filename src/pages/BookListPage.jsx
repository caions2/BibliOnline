import { useEffect, useState } from "react";
import { getAllBooks, buyBook, rentBook } from "../controllers/BooksController";
import "../styles/responsive.css";

export default function BookListPage() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    async function load() {
      const data = await getAllBooks();
      setBooks(data);
    }
    load();
  }, []);

  async function handleBuy(id) {
    await buyBook(id);
    alert("Livro comprado com sucesso!");
  }

  async function handleRent(id) {
    await rentBook(id);
    alert("Livro alugado com sucesso!");
  }

  return (
    <div className="container">
      <h1>Livros Disponíveis</h1>

      {books.length === 0 && <p>Nenhum livro encontrado.</p>}

      <div className="book-grid">
        {books.map((book) => (
          <div key={book.id} className="book-card">
            <h3>{book.title}</h3>
            <p><strong>Autor:</strong> {book.author}</p>
            <p>{book.description}</p>

            <button
              className="buy"
              onClick={() => handleBuy(book.id)}
            >
              Comprar
            </button>

            <button
              className="rent"
              onClick={() => handleRent(book.id)}
            >
              Alugar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
