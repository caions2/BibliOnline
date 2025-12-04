import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../services/firebase";
import "../styles/auth.css";
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";


export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleRegister() {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    // Envia o email de verificação
    await sendEmailVerification(userCredential.user);

    alert("Conta criada! Verifique seu email para ativar a conta.");
  } catch (err) {
    console.error(err);
    alert(err.message);
  }
}

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Criar Conta</h1>

        <input type="email" placeholder="Email"
               onChange={(e) => setEmail(e.target.value)} />

        <input type="password" placeholder="Senha"
               onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleRegister}>Registrar</button>

        <p>
          Já tem conta? <Link to="/">Fazer login</Link>
        </p>
      </div>
    </div>
  );
}
