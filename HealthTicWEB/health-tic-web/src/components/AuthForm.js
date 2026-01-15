import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser, loginUser } from "../api";

const AuthForm = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(""); // ajouté pour le rôle
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      let data;
      if (isLogin) {
        // Connexion
        data = await loginUser(email, password);
      } else {
        // Inscription
        data = await registerUser(username, email, password, role);
      }

      // Stocker le token et le username
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.user.username);
      localStorage.setItem("role", data.user.role); // on stocke le rôle

      // Redirection vers Accueil
      navigate("/accueil");
    } catch (err) {
      if (err.response) setMessage(JSON.stringify(err.response.data));
      else setMessage("Erreur lors de l'opération");
    }
  };

  return (
    <div style={{
      maxWidth: "400px",
      margin: "50px auto",
      padding: "40px",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      textAlign: "center",
      background: "white",
      fontFamily: "Arial, sans-serif"
    }}>
      <h2 style={{ marginBottom: "24px", color: "#1e3a8a" }}>
        {isLogin ? "Connexion" : "Inscription"}
      </h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {!isLogin && (
          <>
            <input
              type="text"
              placeholder="Nom d'utilisateur"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "14px"
              }}
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
              style={{
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "14px"
              }}
            >
              <option value="">Choisissez votre rôle</option>
              <option value="doctor">Docteur</option>
              <option value="patient">Patient</option>
            </select>
          </>
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1",
            fontSize: "14px"
          }}
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1",
            fontSize: "14px"
          }}
        />
        <button
          type="submit"
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            background: "#2563eb",
            color: "white",
            fontWeight: "600",
            fontSize: "16px",
            cursor: "pointer",
            transition: "background 0.2s"
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = "#1e40af"}
          onMouseLeave={(e) => e.currentTarget.style.background = "#2563eb"}
        >
          {isLogin ? "Se connecter" : "S'inscrire"}
        </button>
      </form>

      <p style={{ marginTop: "16px", fontSize: "14px" }}>
        {isLogin ? "Pas encore de compte ?" : "Déjà inscrit ?"}{" "}
        <button
          onClick={() => {
            setIsLogin(!isLogin);
            setMessage("");
          }}
          style={{ background: "none", border: "none", color: "#2563eb", cursor: "pointer", fontWeight: "600" }}
        >
          {isLogin ? "Inscrivez-vous" : "Connectez-vous"}
        </button>
      </p>

      {message && <p style={{ marginTop: "16px", color: "red", fontSize: "14px" }}>{message}</p>}
    </div>
  );
};

export default AuthForm;
