import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";
import { auth } from "../services/firebase";
import { signOut } from "firebase/auth";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useContext(AuthContext);

  function toggleMenu() {
    setOpen(!open);
  }

  function handleLogout() {
    signOut(auth);
  }

  return (
    <>
      {/* Barra superior */}
      <header className="navbar-header">
        <button className="hamburger" onClick={toggleMenu}>
          ☰
        </button>

        <h1 className="navbar-title">BibliOnline</h1>

        {user && (
          <button className="logout-btn" onClick={handleLogout}>
            Sair
          </button>
        )}
      </header>

      {/* Sidebar */}
      <nav className={`sidebar ${open ? "open" : ""}`}>
        <button className="close-btn" onClick={toggleMenu}>
          ✕
        </button>

        <ul>
          <li><Link to="/books" onClick={toggleMenu}>📚 Livros</Link></li>

          <li><Link to="/find-library" onClick={toggleMenu}>📍 Biblioteca Próxima</Link></li>

          {!user && (
            <>
              <li><Link to="/register" onClick={toggleMenu}>📝 Criar Conta</Link></li>
              <li><Link to="/" onClick={toggleMenu}>🔑 Login</Link></li>
            </>
          )}

          {user && (
            <li>
              <button className="menu-logout" onClick={handleLogout}>
                🚪 Sair
              </button>
            </li>
          )}
        </ul>
      </nav>

      {/* Fundo escuro quando menu aberto */}
      {open && <div className="overlay" onClick={toggleMenu}></div>}
    </>
  );
}
