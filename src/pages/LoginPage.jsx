import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase";
import "../styles/auth.css";


export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleLogin() {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    if (!user.emailVerified) {
      alert("Seu email ainda não foi verificado.");
      return;
    }

    navigate("/books");
  } catch (err) {
    alert("Email ou senha inválidos");
  }
}

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Login</h1>

        <input type="email" placeholder="Email"
               onChange={(e) => setEmail(e.target.value)} />

        <input type="password" placeholder="Senha"
               onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleLogin}>Entrar</button>

        <p>
          Não tem conta? <Link to="/register">Criar conta</Link>
        </p>
      </div>
    </div>
  );
}
