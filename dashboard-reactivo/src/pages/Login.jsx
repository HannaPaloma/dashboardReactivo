import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");


  useEffect(() => {
    if (sessionStorage.getItem("autenticado") === "true") {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    if (email.trim() === "" || password.trim() === "") {
      setError("Todos los campos son obligatorios.");
      return;
    }

    if (!email.includes("@")) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }

    if (
      email.trim() === "admin@cbtis.mx" &&
      password === "1234"
    ) {
      sessionStorage.setItem("autenticado", "true");

      navigate("/dashboard", { replace: true });
    } else {
      setError("Correo o contraseña incorrectos.");
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <Link to="/" className="back-link">
          ← Volver al inicio
        </Link>

        <div className="login-header">

          <div className="login-logo">
            TF
          </div>

          <span className="login-subtitle">
            BIENVENIDO A TASKFLOW
          </span>

          <h1>Iniciar sesión</h1>

          <p>
            Ingresa tus datos para acceder a tu espacio de trabajo.
          </p>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">

            <label htmlFor="email">
              Correo electrónico
            </label>

            <input
              type="email"
              id="email"
              placeholder="admin@cbtis.mx"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
            />

          </div>

          <div className="form-group">

            <label htmlFor="password">
              Contraseña
            </label>

            <input
              type="password"
              id="password"
              placeholder="Ingresa tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />

          </div>

          {error && (
            <div className="error-message" role="alert">
              ⚠️ {error}
            </div>
          )}

          <button type="submit" className="login-button">
            Entrar al sistema →
          </button>

        </form>

        <div className="demo-info">

          <span>🔐</span>

          <div>
            <strong>Credenciales de demostración</strong>

            <p>Correo: admin@cbtis.mx</p>

            <p>Contraseña: 1234</p>
          </div>

        </div>

        <p className="login-footer">
          TaskFlow © 2026
        </p>

      </div>

    </div>
  );
}

export default Login;