import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function VerifyCodePage() {
  const [code, setCode] = useState("");
  const { state } = useLocation();
  const navigate = useNavigate();

  async function handleVerify() {
    const res = await fetch("http://localhost:3001/verify-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: state.email,
        password: state.password,
        code,
      }),
    });

    if (res.ok) navigate("/");
    else alert("Código incorreto.");
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Digite o código enviado ao seu email</h1>

        <input
          type="text"
          placeholder="Código"
          onChange={(e) => setCode(e.target.value)}
        />

        <button onClick={handleVerify}>Confirmar</button>
      </div>
    </div>
  );
}
